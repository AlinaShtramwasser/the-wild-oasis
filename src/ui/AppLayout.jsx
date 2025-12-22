/* eslint-disable no-unused-vars */
import React from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";

import Header from "./Header";
import Sidebar from "./Sidebar";

const StyledAppLayout = styled.div`
  display: grid;
  height: 100vh;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr;
`;
//main is the only thing that's scrollable the side bar stays in place
const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow: auto;
`;
//we want to add space between the title of the page and the table for the cabins, we want the table to not stretch all the way across the page when the size changes
const Container = styled.div`
  max-width: 120rem;
  //centers
  margin: 0 auto;
  //creates spaced elements vertically
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function AppLayout() {
  return (
    <StyledAppLayout>
      <Header />
      <Sidebar />
      <Main>
        {/* container aligns the content in the center */}
        <Container>
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
}
export default AppLayout;
