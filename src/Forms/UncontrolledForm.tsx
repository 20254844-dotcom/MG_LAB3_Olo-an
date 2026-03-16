import { useRef} from "react";

interface FeedbackData {
    name: string;
    id: string;
    bookTitle: string;
    author: string;
    reasonForReq: string;
}

function UncontrolledForm() {
    const nameRef = useRef<HTMLInputElement>(null);
    const idRef = useRef<HTMLInputElement>(null);
    const bookTitleRef = useRef<HTMLInputElement>(null);
    const authorRef = useRef<HTMLInputElement>(null);
    const reasonOfReqRef = useRef<HTMLInputElement>(null);

    const UncontrolledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (nameRef.current && idRef.current && bookTitleRef.current && authorRef.current && reasonOfReqRef.current) {
            const data: FeedbackData = {
                name: nameRef.current.value,
                id: idRef.current.value,
                bookTitle: bookTitleRef.current.value,
                author: authorRef.current.value,
                reasonForReq: reasonOfReqRef.current.value
            };
            console.log("Uncontrolled Form Data: ", data);
            alert("Check the console for submitted data.");
        };
        


        return (
            <form onSubmit={UncontrolledSubmit}>
                <div>
                    <label>Name: </label>
                    <input type="text" ref={nameRef} placeholder="Enter Name" />
                </div>
                <br />
                <div>
                    <label>Stuent ID: </label>
                    <input type="number" ref={idRef} placeholder="Enter ID" />
                </div>
                <br />
                <div>
                    <label>Book Title: </label>
                    <input type="text" ref={bookTitleRef} placeholder="Enter the title of the book" />
                </div>
                <br />
                <div>
                    <label>Author: </label>
                    <input type="text" ref={authorRef} placeholder="Enter the Authors name" />
                </div>
                <br />
                <div>
                    <label>Reason of Request: </label>
                    <input type="text" ref={reasonOfReqRef} placeholder="Enter your reason of request" />
                </div>
                <br />
                <button type="submit">Submit</button>
            </form>
        );
    }
}

    export default UncontrolledForm;