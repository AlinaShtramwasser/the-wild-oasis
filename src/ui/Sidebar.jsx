/* eslint-disable no-unused-vars */
import React from "react";
import styled from "styled-components";

// import { useCabins } from "../features/cabins/useCabins.jsx";
import Logo from "./Logo.jsx";
import MainNav from "./MainNav.jsx";

const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);
  //since its a grid item we can say this so it spans the whole height
  grid-row: 1/-1;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function Sidebar() {
  //puts it in cache right away
  // const { isLoading, cabins } = useCabins();
  // console.log("Sidebar cabins:", cabins);

  return (
    <StyledSidebar>
      <Logo />
      <MainNav />
    </StyledSidebar>
  );
}
export default Sidebar;
