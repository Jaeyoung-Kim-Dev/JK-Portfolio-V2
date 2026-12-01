import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
} from 'react-icons/fa';
import { Reveal } from 'react-awesome-reveal';
import Modal from 'react-modal';
import { resolveAsset } from '../../utils/resolveAsset';
import {
  ProjectsCard,
  ProjectsAdditional,
  ProjectTitle,
  ProjectsMoreInfo,
  ProjectCoords,
  ProjectStats,
  ProjectsGeneral,
  ProjectsDetails,
  ProjectLangWrapper,
  ProjectLang,
  ProjectTech,
  ProjectType,
  ProjectsMore,
  ProjectsLink,
  ProjectsIcon,
} from './ProjectsElements';
import './style.css';

Modal.setAppElement('#root');

const getItemsToShow = (width) => {
  if (width >= 1700) return 5;
  if (width >= 1200) return 4;
  if (width >= 870) return 3;
  if (width >= 700) return 2;
  return 1;
};

const CarouselCard = (props) => {
  const { filteredProjects } = props;
  const containerRef = useRef(null);
  const [itemsToShow, setItemsToShow] = useState(() =>
    typeof window !== 'undefined'
      ? getItemsToShow(window.innerWidth * 0.86)
      : 1
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateFromWidth = () => {
      const next = getItemsToShow(el.clientWidth || window.innerWidth * 0.86);
      setItemsToShow((prev) => (prev === next ? prev : next));
    };

    updateFromWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateFromWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateFromWidth);
    return () => window.removeEventListener('resize', updateFromWidth);
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    slidesToScroll: itemsToShow,
    containScroll: 'trimSnaps',
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncCarouselState();
    emblaApi.on('select', syncCarouselState);
    emblaApi.on('reInit', syncCarouselState);
    return () => {
      emblaApi.off('select', syncCarouselState);
      emblaApi.off('reInit', syncCarouselState);
    };
  }, [emblaApi, syncCarouselState]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit({
      align: 'start',
      slidesToScroll: itemsToShow,
      containScroll: 'trimSnaps',
    });
  }, [emblaApi, itemsToShow]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(0);
  }, [emblaApi, filteredProjects]);

  const showControls = filteredProjects.length > 0;
  const slideBasis = `${100 / itemsToShow}%`;

  return (
    <Reveal from='right'>
      <div className='embla' ref={containerRef}>
        <div className='embla__controls-row'>
          {showControls && (
            <button
              type='button'
              className='rec rec-arrow rec-arrow-left'
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label='Previous projects'
            >
              <FaChevronLeft />
            </button>
          )}

          <div className='embla__viewport' ref={emblaRef}>
            <div className='embla__container'>
              {filteredProjects.map((project, key) => (
                <div
                  className='embla__slide'
                  key={project.name || key}
                  style={{ flex: `0 0 ${slideBasis}`, minWidth: 0 }}
                >
                  <ProjectsCard>
                    <ProjectsAdditional>
                      <ProjectTitle>{project.name}</ProjectTitle>
                      <ProjectsMoreInfo>
                        <ProjectsIcon
                          src={resolveAsset(
                            require(`../../images/projects/${project.img}`)
                          )}
                          alt={project.name}
                        />
                        <ProjectCoords>
                          <ProjectLangWrapper>
                            {project.languages.map((language, langKey) => (
                              <ProjectLang key={langKey}>{language}</ProjectLang>
                            ))}
                          </ProjectLangWrapper>
                          {project.technologies.length ? (
                            <ProjectLangWrapper>
                              {project.technologies.map(
                                (technology, techKey) => (
                                  <ProjectTech key={techKey}>
                                    {technology}
                                  </ProjectTech>
                                )
                              )}
                            </ProjectLangWrapper>
                          ) : (
                            ''
                          )}
                        </ProjectCoords>
                        <ProjectStats>
                          <ProjectsLink
                            href={`${project.git}`}
                            rel='noreferrer'
                            target='_blank'
                          >
                            <FaGithub />
                          </ProjectsLink>
                          {project.link ? (
                            <ProjectsLink
                              href={`${project.link}`}
                              rel='noreferrer'
                              target='_blank'
                            >
                              <FaExternalLinkAlt />
                            </ProjectsLink>
                          ) : (
                            ''
                          )}
                        </ProjectStats>
                      </ProjectsMoreInfo>
                    </ProjectsAdditional>
                    <ProjectsGeneral>
                      <ProjectsIcon
                        src={resolveAsset(
                          require(`../../images/projects/${project.img}`)
                        )}
                        alt={project.name}
                      />
                      <ProjectLangWrapper>
                        {project.types.map((type, typeKey) => (
                          <ProjectType key={typeKey}>{type}</ProjectType>
                        ))}
                      </ProjectLangWrapper>
                      <div>
                        {project.details.map((detail, detailKey) => (
                          <ProjectsDetails key={detailKey}>
                            {detail}
                          </ProjectsDetails>
                        ))}
                      </div>
                      <br />
                      {itemsToShow > 1 ? (
                        <ProjectsMore>
                          Mouse over the CARD for more info
                        </ProjectsMore>
                      ) : (
                        <ProjectsMore>
                          Touch the card TITLE for more info
                        </ProjectsMore>
                      )}
                    </ProjectsGeneral>
                  </ProjectsCard>
                </div>
              ))}
            </div>
          </div>

          {showControls && (
            <button
              type='button'
              className='rec rec-arrow rec-arrow-right'
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label='Next projects'
            >
              <FaChevronRight />
            </button>
          )}
        </div>

        {showControls && scrollSnaps.length > 1 && (
          <div className='rec-pagination'>
            {scrollSnaps.map((_, idx) => (
              <button
                key={idx}
                type='button'
                className={`rec-dot${idx === selectedIndex ? ' rec-dot_active' : ''}`}
                onClick={() => emblaApi?.scrollTo(idx)}
                aria-label={`Go to page ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
};

export default CarouselCard;
