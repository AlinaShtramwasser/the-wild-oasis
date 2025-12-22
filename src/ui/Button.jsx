/* eslint-disable no-unused-vars */
import styled, { css } from "styled-components";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;
  `,
};

const variations = {
  primary: css`
    color: var(--color-brand-50);
    background-color: var(--color-brand-600);

    &:hover {
      background-color: var(--color-brand-700);
    }
  `,
  secondary: css`
    color: var(--color-grey-600);
    background: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
  danger: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);

    &:hover {
      background-color: var(--color-red-800);
    }
  `,
};
const Button = styled.button`
  border-radius: var(--border-radius-sm);
  color: var(--color-brand-50);
  box-shadow: var(--shadow-md);
  border: none;
  ${(props) => sizes[props.size]};
  ${(props) => variations[props.variation]};
  //font-family: inherit;
  //font-size: 1.4rem;
  //font-weight: 500;
  //padding: 1.2rem 1.6rem;
  //this way the css is in central space and u just use it
  //background-color: var(--color-brand-600);
  //cursor: pointer;
  //& selects the element and we pick hover as the thing we want to change same as button:hover in normal css
  /* &:hover {
    background-color: var(--color-brand-700);
  } */
`;
Button.defaultProps = {
  size: "medium",
  variation: "primary",
};
export default Button;
