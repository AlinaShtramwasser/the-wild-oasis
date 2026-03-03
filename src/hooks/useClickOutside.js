import { useEffect, useRef } from "react";

export default function useClickOutside(close, listenCapturing = true) {
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      //the dom node is stored here
      if (ref.current && !ref.current.contains(e.target)) {
        close();
      }
    }
    //we need to use the event when it moves down the dom tree - capturing phase - otherwise if we click on the button to open
    //the modal the modal doesn't open because it detects a click outside the modal and closes it immediately
    document.addEventListener("click", handleClick, listenCapturing);
    return () =>
      document.removeEventListener("click", handleClick, listenCapturing);
  }, [close, listenCapturing]);
  return ref;
}
