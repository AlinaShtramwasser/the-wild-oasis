/* eslint-disable no-unused-vars */
import styled, { css } from "styled-components";

//can have css in external variable but the syntax below does not result in highlighted syntax
//const test = `text-align: center;`;
//importing the css function from styled fixes that i.e. highlights syntax and
// also allows for interpolations i.e. u can
// have a logical expression
// const test = css`
//   text-align: center;
//   ${10 > 5 && "background-color: yellow"}
// `;
const Heading = styled.h1`
  //font-size: 30px;
  /* can have logic conditions here: font-size: \${10 > 5
    ? "30px"
    : "5px"}; */
  //font-weight: 600;
  //background-color: yellow;
  //can call the test variable here
  /* $\{test} */
  //to write javascript use $\{\} inside the template literal
  //for the prop named type it would be:
  /* ${(props) =>
    props.type === "h1" &&
    css`
      font-size: 3rem;
      font-weight: 600;
    `} */
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 3rem;
      font-weight: 600;
    `}
  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 2rem;
      font-weight: 600;
    `}

  ${(props) =>
    props.as === "h3" &&
    css`
      font-size: 2rem;
      font-weight: 500;
    `}
`;
export default Heading;
