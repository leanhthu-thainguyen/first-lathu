import React, { useState, useEffect } from 'react';
import classNames from 'classnames/bind';
import styles from './Slideshow.module.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae',
    title: 'Summer Collection 2025',
    subtitle: 'Discover the latest trends',
    buttonText: 'Shop Now',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1496747611176-843d2e3e6b8e',
    title: 'Elegant Evening Wear',
    subtitle: 'Make every moment shine',
    buttonText: 'Explore Collection',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050',
    title: 'Casual Chic',
    subtitle: 'Comfort meets style',
    buttonText: 'Browse Now',
  },
];

const cx = classNames.bind(styles);

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className={cx('slideshow')}>
      <div className={cx('slides')}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={cx('slide', { active: index === currentSlide })}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className={cx('content')}>
              <h2 className={cx('title')}>{slide.title}</h2>
              <p className={cx('subtitle')}>{slide.subtitle}</p>
              <button className={cx('button')}>{slide.buttonText}</button>
            </div>
          </div>
        ))}
      </div>
      <div className={cx('dots')}>
        {slides.map((_, index) => (
          <span
            key={index}
            className={cx('dot', { active: index === currentSlide })}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slideshow;