// Adapted from React Bits by David Haz. See NOTICE.md and licenses/react-bits.txt.
import React, { Fragment, useEffect, useRef, useState } from 'react';
import './blur-text.css';

export default function BlurText({ text = '', className = '', delay = 55 }) {
  const root = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span className={className} ref={root}>
      <span className="pauta-blur-reader">{text}</span>
      <span aria-hidden="true" data-blur-entered={inView}>
        {text.split(' ').map((segment, index) => (
          <Fragment key={index}>
            {index > 0 && ' '}
            <span className="pauta-blur-piece" style={{ animationDelay: `${index * delay}ms` }}>
              {segment}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
