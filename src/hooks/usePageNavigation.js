import { useCallback, useEffect, useState } from 'react';

const motionQuery = '(prefers-reduced-motion: reduce)';
const getPage = (pathname = window.location.pathname) =>
  pathname.replace(/\/+$/, '') || '/';

export default function usePageNavigation() {
  const [navigation, setNavigation] = useState(() => ({
    page: getPage(),
    nextPage: null,
    phase: 'idle',
  }));

  const changePage = useCallback((nextPage) => {
    const reduceMotion = window.matchMedia(motionQuery).matches;

    setNavigation(current => {
      if (nextPage === current.page || reduceMotion) {
        return { page: nextPage, nextPage: null, phase: 'idle' };
      }
      return { ...current, nextPage, phase: 'exit' };
    });
  }, []);

  useEffect(() => {
    const motion = window.matchMedia(motionQuery);
    const handleHistory = () => changePage(getPage());
    const handleMotion = () => {
      if (motion.matches) {
        setNavigation(current => ({
          page: current.nextPage ?? current.page,
          nextPage: null,
          phase: 'idle',
        }));
      }
    };

    window.addEventListener('popstate', handleHistory);
    motion.addEventListener('change', handleMotion);
    return () => {
      window.removeEventListener('popstate', handleHistory);
      motion.removeEventListener('change', handleMotion);
    };
  }, [changePage]);

  function navigate(event) {
    // Keep modified clicks and opening links in a new tab native to the browser.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.currentTarget;
    if (link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    const url = new URL(link.href);
    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    if (url.href !== window.location.href) {
      window.history.pushState(null, '', url.pathname);
    }
    changePage(getPage(url.pathname));
  }

  function finishTransition(event) {
    // Child animations must not complete the page transition.
    if (event.target !== event.currentTarget) return;

    setNavigation(current => {
      if (event.animationName === 'page-exit' && current.phase === 'exit') {
        return { page: current.nextPage, nextPage: null, phase: 'enter' };
      }
      if (event.animationName === 'page-enter' && current.phase === 'enter') {
        return { ...current, phase: 'idle' };
      }
      return current;
    });
  }

  return { page: navigation.page, phase: navigation.phase, navigate, finishTransition };
}
