


import { Container, Nav, Navbar, NavDropdown, Card, Row, Col, Carousel } from "react-bootstrap"
import { useEffect, useState } from "react";


function BooksCarousel() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=javascript&limit=18")
      .then(res => res.json())
      .then(data => {
        const booksWithPrice = (data.docs || []).map(book => ({
          ...book,
          price: (Math.random() * 30 + 5).toFixed(2)
        }));

        setBooks(booksWithPrice);
      })
      .catch(err => console.error(err));
  }, []);

  // Função para dividir em grupos de 5
  const chunkBooks = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  };

  const bookSlides = chunkBooks(books, 5);

  return (

    <Container className="py-4 First">

      <div className="Welcome1">
        <div className="Welcome">
         
        </div>
        <div className="Browsesearch">
          <a href="" >Romance</a>
        </div>
      </div>
      <Row className="justify-content-center ">
        <Col lg={11}>
          <Carousel interval={null} indicators={false} >
            {bookSlides.map((slide, index) => (
              <Carousel.Item key={index}>
                <Row xs={2} sm={3} md={4} lg={5} className="g-3">
                  {slide.map((book, idx) => (
                    <Col  key={idx}>

                      <Card className="h-100">
                        <Card.Img
                          variant="top"
                          src={
                            book.cover_i
                              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                              : "https://via.placeholder.com/150"
                          }
                          style={{
                            height: "280px",
                            objectFit: "cover",
                          }}
                        />
                        <Card.Body className="d-flex flex-column">
                          <Card.Title style={{ fontSize: "0.85rem" }}>
                            {book.title}
                          </Card.Title>

                          <Card.Text style={{ fontSize: "0.75rem" }}>
                            {book.author_name?.[0] || "Autor desconhecido"}
                          </Card.Text>

                          <div className="mt-auto d-flex align-items-center">
                            <span className="fw-bold text-danger  me-5">
                              {book.price}€
                            </span>

                            <button className="btn btn-danger btn-sm " style={{ marginLeft: "8px" }}>
                              Adicionar
                            </button>
                          </div>
                        </Card.Body>
                      </Card>

                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>
      </Row>
    </Container>
  );
}

export default BooksCarousel;