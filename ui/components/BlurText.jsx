// Adapted from React Bits by David Haz. See NOTICE.md and licenses/react-bits.txt.
import React, { Fragment, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './blur-text.css';

const from = { filter: 'blur(6px)', opacity: 0, y: 10 };
const to = {
  filter: ['blur(6px)', 'blur(2px)', 'blur(0px)'],
  opacity: [0, .78, 1],
  y: [10, -1, 0],
};

export default function BlurText({ text = '', className = '', delay = 55 }) {
  const root = useRef(null);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !window.IntersectionObserver) {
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
  }, [reduced]);

  return (
    <span className={className} ref={root}>
      <span className="pauta-blur-reader">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((segment, index) => (
          <Fragment key={index}>
            {index > 0 && ' '}
            <motion.span className="pauta-blur-piece" initial={reduced ? false : from}
              animate={reduced ? undefined : inView ? to : from}
              transition={{ duration: .45, times: [0, .55, 1], delay: index * delay / 1000 }}>
              {segment}
            </motion.span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
