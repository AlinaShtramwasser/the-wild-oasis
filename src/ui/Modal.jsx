/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { createContext, useContext, cloneElement } from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import styled from "styled-components";

import useClickOutside from "../hooks/useClickOutside";

const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 3.2rem 4rem;
  transition: all 0.5s;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    /* Sometimes we need both */
    /* fill: var(--color-grey-500);
    stroke: var(--color-grey-500); */
    color: var(--color-grey-500);
  }
`;
const ModalContext = createContext();
function Modal({ children }) {
  const [openName, setOpenName] = React.useState("");
  const close = () => setOpenName("");
  const open = setOpenName;
  console.log("Modal render", openName);
  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
}

function Open({ children, opens: opensWindowName }) {
  const { open } = useContext(ModalContext);
  return cloneElement(children, {
    onClick: () => open(opensWindowName),
  });
}

function Window({ children, name }) {
  const { openName, close } = useContext(ModalContext);
  //manually select modal
  const ref = useClickOutside(close);

  //   function handleClick(e) {
  //     //the dom node is stored here
  //     if (ref.current && !ref.current.contains(e.target)) {
  //       close();
  //     }
  //   }
  //   //we need to use the event when it moves down the dom tree - capturing phase - otherwise if we click on the button to open
  //   //the modal the modal doesn't open because it detects a click outside the modal and closes it immediately
  //   document.addEventListener("click", handleClick, true);
  //   return () => document.removeEventListener("click", handleClick, true);
  // }, [close]);

  if (name !== openName) return null;
  //otherwise the modal can be cut off by overflow hidden of parent containers - this way the modal is completely outside the app hierarchy
  return createPortal(
    <Overlay>
      <StyledModal ref={ref}>
        <Button onClick={close} aria-label="Close modal">
          <HiXMark />
        </Button>
        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </StyledModal>
    </Overlay>,
    document.body
    //document.querySelector("#modal-root") or anywhere else becomes a child of the body
  );
}
Modal.Open = Open;
Modal.Window = Window;
export default Modal;
