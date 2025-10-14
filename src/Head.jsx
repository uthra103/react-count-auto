import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Head() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand className='text-light fw-bolder'>
          <img
            alt=""
            src="https://th.bing.com/th/id/OIP.ga512pTT5H43G2nLXpSteQHaHa?w=156&h=150&c=6&o=7&cb=12&dpr=1.3&pid=1.7&rm=3"
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{' '}
          Count-Auto
        </Navbar.Brand>
      </Container>
    </Navbar>
  )
}

export default Head
