import BookForm from "./Form";
import BookTable from "./Table";
import "./index.css";
import type { DataType } from "./Table";
import { useState } from "react";

const BookPage = () => {
    const [data, setData] = useState<DataType[]>([]);
    const [editingBook, setEditingBook] = useState<DataType | null>(null);

    return (
        <div className="container" style={{ display: 'flex', gap: '20px' }}>
            <BookForm
                setData={setData}
                editingBook={editingBook}
                setEditingBook={setEditingBook}
            />
            <BookTable
                data={data}
                setEditingBook={setEditingBook}
            />
        </div>
    );
}

export default BookPage;