import { useState, useRef, ChangeEvent } from "react";
import { Form, Button, Container, Row, Col, Alert } from "react-bootstrap";

interface FeedbackData {
    name: string;
    id: string;
    bookTitle: string;
    author: string;
    reasonForReq: string;
}

function ConAndUn() {
    // Controlled state
    const [name, setName] = useState<string>("");
    const [id, setID] = useState<string>("");
    const [bookTitle, setBookTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [reasonForReq, setRequest] = useState<string>("");
    const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

    // Uncontrolled Refs
    const nameRef = useRef<HTMLInputElement>(null);
    const idRef = useRef<HTMLInputElement>(null);
    const bookTitleRef = useRef<HTMLInputElement>(null);
    const authorRef = useRef<HTMLInputElement>(null);
    const reasonOfReqRef = useRef<HTMLInputElement>(null);

    const handleControlledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data: FeedbackData = {
            name,
            id,
            bookTitle,
            author,
            reasonForReq,
        };

        setSubmittedData(data);
        setName("");
        setID("");
        setBookTitle("");
        setAuthor("");
        setRequest("");
    };

    const handleUncontrolledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (
            nameRef.current &&
            idRef.current &&
            bookTitleRef.current &&
            authorRef.current &&
            reasonOfReqRef.current
        ) {
            const data: FeedbackData = {
                name: nameRef.current.value,
                id: idRef.current.value,
                bookTitle: bookTitleRef.current.value,
                author: authorRef.current.value,
                reasonForReq: reasonOfReqRef.current.value,
            };
            console.log("Uncontrolled Form Data: ", data);
            alert("Check the console for submitted data.");
        }
    };

    return (
        <Container>
            <Row className="my-4">
                <Col md={6}>
                    <h1>Controlled Form Submission</h1>
                    <Form onSubmit={handleControlledSubmit}>
                        <Form.Group controlId="name">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={name}
                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                    setName(e.target.value)
                                }
                                placeholder="Enter Name"
                            />
                        </Form.Group>

                        <Form.Group controlId="studentId">
                            <Form.Label>Student ID</Form.Label>
                            <Form.Control
                                type="number"
                                value={id}
                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                    setID(e.target.value)
                                }
                                placeholder="Enter Student ID"
                            />
                        </Form.Group>

                        <Form.Group controlId="bookTitle">
                            <Form.Label>Book Title</Form.Label>
                            <Form.Control
                                type="text"
                                value={bookTitle}
                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                    setBookTitle(e.target.value)
                                }
                                placeholder="Book title"
                            />
                        </Form.Group>

                        <Form.Group controlId="author">
                            <Form.Label>Author</Form.Label>
                            <Form.Control
                                type="text"
                                value={author}
                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                    setAuthor(e.target.value)
                                }
                                placeholder="Enter the Author's Name"
                            />
                        </Form.Group>

                        <Form.Group controlId="reasonForReq">
                            <Form.Label>Reason For Request</Form.Label>
                            <Form.Control
                                as="textarea"
                                value={reasonForReq}
                                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                                    setRequest(e.target.value)
                                }
                                placeholder="Write your reason for request"
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit">
                            Submit
                        </Button>

                        {submittedData && (
                            <Alert variant="success" className="mt-4">
                                <h3>Submitted Feedback</h3>
                                <p><strong>Name:</strong> {submittedData.name}</p>
                                <p><strong>Course:</strong> {submittedData.id}</p>
                                <p><strong>Book Title:</strong> {submittedData.bookTitle}</p>
                                <p><strong>Author:</strong> {submittedData.author}</p>
                                <p><strong>Reason For Request:</strong> {submittedData.reasonForReq}</p>
                            </Alert>
                        )}
                    </Form>
                </Col>

                <Col md={6}>
                    <h1>Uncontrolled Form Submission</h1>
                    <Form onSubmit={handleUncontrolledSubmit}>
                        <Form.Group controlId="nameUncontrolled">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                ref={nameRef}
                                placeholder="Enter Name"
                            />
                        </Form.Group>

                        <Form.Group controlId="studentIdUncontrolled">
                            <Form.Label>Student ID</Form.Label>
                            <Form.Control
                                type="number"
                                ref={idRef}
                                placeholder="Enter Student ID"
                            />
                        </Form.Group>

                        <Form.Group controlId="bookTitleUncontrolled">
                            <Form.Label>Book Title</Form.Label>
                            <Form.Control
                                type="text"
                                ref={bookTitleRef}
                                placeholder="Enter Book Title"
                            />
                        </Form.Group>

                        <Form.Group controlId="authorUncontrolled">
                            <Form.Label>Author</Form.Label>
                            <Form.Control
                                type="text"
                                ref={authorRef}
                                placeholder="Enter Author's Name"
                            />
                        </Form.Group>

                        <Form.Group controlId="reasonForReqUncontrolled">
                            <Form.Label>Reason of Request</Form.Label>
                            <Form.Control
                                as="textarea"
                                ref={reasonOfReqRef}
                            />
                        </Form.Group>

                        <Button variant="secondary" type="submit">
                            Submit
                        </Button>
                    </Form>
                </Col>
            </Row>
        </Container>
    );
}

export default ConAndUn;