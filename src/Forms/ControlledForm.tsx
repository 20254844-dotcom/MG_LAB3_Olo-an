import { useState, , ChangeEvent } from "react";

interface FeedbackData {
    name: string;
    id: string;
    bookTitle: string;
    author: string;
    reasonForReq: string;
}
function ControlledForm() {
    const [name, setName] = useState<string>("");
    const [id, setID] = useState<string>("");
    const [bookTitle, setBookTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [reasonForReq, setRequest] = useState<string>("");
    const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

    const handleControlledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data: FeedbackData = {
            name,
            id,
            bookTitle,
            author,
            reasonForReq

        };

        setSubmittedData(data);
        setName("");
        setID("");
        setBookTitle("");
        setAuthor("");
        setRequest("");
    };

    return (
        <form onSubmit={handleControlledSubmit}>
            <div>
                <label>Name: </label>
                <input
                    type="text"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setName(e.target.value)
                    }
                    placeholder="Enter Name"
                />
            </div>
            <br />
            <div>
                <label>Student ID: </label>
                <input
                    type="number"
                    value={id}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setID(e.target.value)
                    }
                    placeholder="Enter Student ID"
                />
            </div>
            <br />
            <div>
                <label>Book Title: </label>
                <input
                    type="text"
                    value={bookTitle}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setBookTitle(e.target.value)
                    }
                    placeholder="Book title"
                />
            </div>
            <br />
            <div>
                <label>Author: </label>
                <input
                    type="text"
                    value={author}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setAuthor(e.target.value)
                    }
                    placeholder="Enter the Author's Name"
                />
            </div>
            <br />
            <div>
                <label>Reason For Request: </label>
                <textarea
                    value={reasonForReq}
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                        setRequest(e.target.value)
                    }
                />
            </div>
            <br />
            <button type="submit">Submit</button>
            {submittedData && (
                <div style={{ marginTop: "20px" }}>
                    <h3>Submitted Feedback</h3>
                    <p><strong>Name:</strong> {submittedData.name}</p>
                    <p><strong>Course:</strong> {submittedData.id}</p>
                    <p><strong>Book Title:</strong> {submittedData.bookTitle}</p>
                    <p><strong>Author:</strong> {submittedData.author}</p>
                    <p><strong>Reason For Request:</strong> {submittedData.reasonForReq}</p>
                </div>
            )}
        </form>




    );
}
export default ControlledForm;