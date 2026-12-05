

import { Navbar, Nav, NavDropdown, Form, Button, Container, InputGroup, ListGroup } from "react-bootstrap"
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FirstLogo from './img/new labary.png'
import { Link } from "react-router-dom";

import { useAuth } from "./AuthCriterion"
import { Modal } from "react-bootstrap";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faMagnifyingGlass, faRightToBracket, faXmark, faCartArrowDown } from "@fortawesome/free-solid-svg-icons"
import 'bootstrap/dist/css/bootstrap.min.css';

function MyNavbar() {
  const [hideLogout, setHideLogout] = useState(false);
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [inputValue, setInputValue] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const navigate = useNavigate();
  const handleChange = (event) => {
    setInputValue(event.target.value);
  }

  const searchBooks = () => {
    if (!inputValue) return;
    navigate(`/search?q=${inputValue}`)
    setSuggestions([])
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchBooks();
    }
  };

  useEffect(() => {
    if (inputValue.length < 3) {
      setSuggestions([])
      return
    }
    const fetchSuggestions = async () => {
      try {

        const response = await fetch(
          `https://openlibrary.org/search.json?q=${inputValue}&limit=5`
        )
        const data = await response.json()
        setSuggestions(data.docs)
      } catch (error) {
        console.log(error)
      }
    }
    fetchSuggestions()

  }, [inputValue])


  useEffect(() => {
    const handleScroll = () => {
      console.log(window.scrollY);
      if (window.scrollY > 100) {
        console.log("sconder");
        setHideLogout(true);
      } else {
        console.log("mostrar")
        setHideLogout(false);
      }

    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);




  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)

  }, [])






  return (
    <>
      <Navbar
        expand="lg"
        fixed="top"
        className={`custom-navbar ${scrolled ? "navbar-scroll" : ""}`}
      >
       <Container fluid className="navbar-container">

          <Navbar.Brand as={Link} to="/">
            <img
              src={FirstLogo}
              alt="Library"
              className="navbar-logo"
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />



          
      <Navbar.Collapse id="navbarScroll">

    {/* Menu da esquerda */}
   <Nav className="navbar-left">

        <Nav.Link as={Link} to="/">
            Home
        </Nav.Link>

        <NavDropdown title="Browse" id="navbarScrollingDropdown">
       
                <NavDropdown.Item href="#subjects">Subjects</NavDropdown.Item>
                <NavDropdown.Item href="#random">Random Book</NavDropdown.Item>
                <NavDropdown.Item href="#advanced">Advanced Search</NavDropdown.Item>

        </NavDropdown>

    </Nav>

    {/* Pesquisa ao centro */}
    <Form className="search-form">

        <InputGroup className="search-group">
             <NavDropdown
    title="All"
    className="drop-all"
    id="navbarScrollingDropdown"
  >
    <NavDropdown.Item>Title</NavDropdown.Item>
    <NavDropdown.Item>Author</NavDropdown.Item>
  </NavDropdown>

  <Form.Control
    className="search-input"
    value={inputValue}
    onChange={handleChange}
    onKeyDown={handleKeyPress}
    type="search"
    placeholder="Search books..."
  />

  <Button className="search-btn" onClick={searchBooks}>
    <FontAwesomeIcon icon={faMagnifyingGlass}/>
  </Button>
              
        </InputGroup>

             {suggestions.length > 0 && (

                  <ListGroup
                    className="position-absolute w-100"
                    style={{ top: "45px", zIndex: 1000 }}
                  >
                    {suggestions.map((book, index) => (
                      <ListGroup.Item
                        key={index}
                        action

                        onClick={() => {
                          navigate(`/search?q=${encodeURIComponent(book.title)}`);
                          setSuggestions([]);
                        }}
                      >
                        {book.title}
                        {book.author_name && `- ${book.author_name[0]}`}

                      </ListGroup.Item>

                    ))}

                  </ListGroup>
                )}

    </Form>

    {/* Zona direita */}
    <Nav className="navbar-right">

        {user ? (

                      <>
                  {<span className="user-area" > Hi, (a) <FontAwesomeIcon icon={faUser} onClick={() => navigate("/Profile")} className="icon-user" />
                    <span className="user-name">
                      {user.name}
                    </span>  <FontAwesomeIcon icon={faCartArrowDown} className="icon-cart" onClick={() => navigate("/Ordes")} />  </span>}

                  <Button
                    variant="outline-danger"
                    onClick={() => setShowModal(true)}
                    style={{
                      opacity: hideLogout ? 0 : 1,
                      transition: "0.3s ease",
                      pointerEvents: hideLogout ? "none" : "auto"
                    }}
                  >
                    Logout
                  </Button>
                </>


        ) :(
               
          <>

                  <Button
                    variant="link"
                    as={Link}
                    to="/Login1"
                    className="login-btn"
                  >
                    Login
                  </Button    >
                  {/*  <Button as={Link} to="/" variant="outline-primary"> Login </Button> */}

                  <Button variant="primary"
                    className="rounded-pill"
                    as={Link}
                    to="/Signup">
                    Sign Up
                  </Button>
                </>
      

        )}

    </Nav>

</Navbar.Collapse>
         

        </Container>

      </Navbar>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header className="d-flex justify-content-between align-items-center" >

          <Modal.Title> End of Session </Modal.Title>
          <FontAwesomeIcon
            icon={faXmark}
            onClick={() => setShowModal(false)}
            className="closeX"
          />

        </Modal.Header>
        <Modal.Body>
          Do you want to log out??
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            No
          </Button>

          <Button
            variant="primary"
            onClick={() => {
              setShowModal(false);
              logout();
              navigate("/");
            }}
          >
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );

}
export default MyNavbar
















