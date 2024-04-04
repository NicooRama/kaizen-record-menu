import './App.css'
import styled from "styled-components";
import {apps} from "./data.ts";

const Container = styled.div`
`

const Cards = styled.div`
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(auto-fit, 250px);
    grid-template-rows: repeat(auto-fit, 250px);
    justify-content: center;
`

const Card = styled.a`
    color: black;
    border: 1px solid #c7c7c7;
    border-radius: 8px;
    align-content: center;

    img {
        width: 96px;
        height: 96px;
    }

    p {
        margin: 0;
    }

    &:hover {
        background-color: #f3f4ff;
    }
`

function App() {
  return (
    <>
      <Container>
          <h1>Kaizen Record APPs</h1>
        <Cards>
          {apps.map((app) => (
            <Card key={app.name} href={app.link}>
                <img src={app.logo} alt={''} />
                <p>{app.name}</p>
            </Card>
            ))}
        </Cards>
      </Container>
    </>
  )
}

export default App
