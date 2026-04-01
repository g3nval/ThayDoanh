import { Input, Table } from "antd";
import type { TableProps } from "antd";
import { Header } from "antd/es/layout/layout";

export type DataType = {
    key: string;
    orderId: number;
    image?: string;
    bookName: string;
    type: string;
    price: number;
    author: string;
    email: string;
    phone: number;
}

const columns: TableProps<DataType>["columns"] = [
    { title: "STT", dataIndex: "orderId", key: "orderId" },
    { title: "Hình Ảnh", dataIndex: "image", key: "image" },
    { title: "Tên Sách", dataIndex: "bookName", key: "bookName" },
    { title: "Chuyên Mục", dataIndex: "type", key: "type" },
    { title: "Giá Tiền", dataIndex: "price", key: "price" },
    { title: "Tác Giả", dataIndex: "author", key: "author" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Điện Thoại", dataIndex: "phone", key: "phone" },
];

type BookTableProps = {
    data: DataType[];
    setEditingBook: React.Dispatch<React.SetStateAction<DataType | null>>;
};

function BookTable({ data, setEditingBook }: BookTableProps) {
    return (
        <div className="content-right">
            <Header style={{ backgroundColor: '#2298cb', padding: 10, marginBottom: 10, color: 'white' }}>
                Quản Lý Sách
            </Header>
            <Input
                placeholder="Tìm kiếm ..."
                style={{ marginBottom: 16 }}
            />
            <Table
                columns={columns}
                pagination={false}
                dataSource={data}
                onRow={(record) => {
                    return {
                        onClick: () => setEditingBook(record),
                    };
                }}
                bordered
            />
        </div>
    );
}

export default BookTable;