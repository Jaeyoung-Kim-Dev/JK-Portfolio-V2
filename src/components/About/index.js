import React, { useState } from 'react';
import { Cascade, Reveal } from 'react-awesome-reveal';
import technologies from './technologies.json';
import { resolveAsset } from '../../utils/resolveAsset';
import {
  AboutContainer,
  AboutWrapper,
  AboutRow,
  Column1,
  ImgWrap,
  Bubble,
  Img,
  Column2,
  Heading,
  Subtitle,
  Link,
  TechWrapper,
  TechIconWrapper,
  TechIcon,
} from './AboutElements';

const bubbles = [
  'Well done! You made it!',
  'Beautiful! Almost there!',
  'Good job! One more!',
  'Please touch Lego blocks!',
];

const bgCorlors = ['#6f0808', '#086f23', '#5f086f', '#080b6f'];

const About = () => {
  const [photoNumber, setPhotoNumber] = useState(3);
  // const [bubbles, setBubbles] = useState([]);
  const [currentBubble, setCurrentBubble] = useState(bubbles[3]);
  const [bgColor, setBgColor] = useState(bgCorlors[3]);

  const myNextPhoto = () => {
    setPhotoNumber(photoNumber === 0 ? 3 : photoNumber - 1);
    setCurrentBubble(photoNumber === 0 ? bubbles[3] : bubbles[photoNumber - 1]);
    setBgColor(photoNumber === 0 ? bgCorlors[3] : bgCorlors[photoNumber - 1]);
  };

  return (
    <>
      <AboutContainer id={'about'}>
        <AboutWrapper>
          <AboutRow>
            <Column1>
              <ImgWrap>
                <Reveal
                  keyframes={[
                    {
                      opacity: 0,
                      transform: 'perspective(400px) rotateY(90deg)',
                    },
                    {
                      opacity: 1,
                      transform: 'perspective(400px) rotateY(0deg)',
                    },
                  ]}
                >
                  <Bubble $bgCorlor={bgColor}>{currentBubble}</Bubble>
                </Reveal>
                <Img
                  src={resolveAsset(
                    require(`../../images/about/me${photoNumber}.jpg`),
                  )}
                  alt={'me'}
                  onClick={myNextPhoto}
                />
              </ImgWrap>
            </Column1>
            <Column2>
              <Cascade from='right'>
                {/* <TopLine>ABOUT</TopLine> */}
                <Heading>Hello, everyone!</Heading>
                <Subtitle>
                  I&apos;m a{' '}
                  <Link
                    href='https://goo.gl/maps/JETtmSSc4aV6cG7k6'
                    rel='noreferrer'
                    target='_blank'
                  >
                    Calgary
                  </Link>
                  -based Full-Stack Software Developer with over 5 years of
                  experience designing, building, and modernizing production
                  enterprise web applications. Solving challenging problems
                  fuels me—from crafting reusable UI architectures to optimizing
                  search performance and resolving root-cause production issues.
                </Subtitle>
                <Subtitle>
                  Since graduating from{' '}
                  <Link
                    href='https://www.sait.ca/programs-and-courses/full-time-studies/diplomas/information-technology'
                    rel='noreferrer'
                    target='_blank'
                  >
                    Southern Alberta Institute of Technology
                  </Link>
                  , I&apos;ve led engineering delivery, reduced technical debt,
                  mentored teammates through peer code reviews, and adopted
                  AI-assisted workflows across financial analytics, supply
                  management, and e-commerce platforms.
                </Subtitle>
                <TechWrapper>
                  {technologies.map((tech, key) => (
                    <TechIconWrapper
                      key={key}
                      href={tech.link}
                      target='_blank'
                      rel='noreferrer'
                      title={tech.name}
                    >
                      <TechIcon src={tech.imgLink} alt={tech.name} />
                    </TechIconWrapper>
                  ))}
                </TechWrapper>
              </Cascade>
            </Column2>
          </AboutRow>
        </AboutWrapper>
      </AboutContainer>
    </>
  );
};

export default About;
