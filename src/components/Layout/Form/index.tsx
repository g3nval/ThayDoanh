import type { FormProps } from 'antd';
import { Button, Form, Input, InputNumber, Select, Space } from 'antd';
import './index.css';
import { Header } from "antd/es/layout/layout";
import type { DataType } from "../Table";
import { useEffect } from 'react';

export type FieldType = {
    bookName: string;
    image?: string;
    type: string;
    price: number;
    description?: string;
    author: string;
    email: string;
    phone: number;
};

type BookFormProps = {
    setData: React.Dispatch<React.SetStateAction<DataType[]>>;
    editingBook: DataType | null;
    setEditingBook: React.Dispatch<React.SetStateAction<DataType | null>>;
};

function BookForm({ setData, editingBook, setEditingBook }: BookFormProps) {
    const [form] = Form.useForm<FieldType>();

    useEffect(() => {
        if (editingBook) {
            form.setFieldsValue(editingBook);
        } else {
            form.resetFields();
        }
    }, [editingBook, form]);

    const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
        if (editingBook) {
            setData((prev) =>
                prev.map((item) =>
                    item.key === editingBook.key ? { ...item, ...values } : item
                )
            );
            setEditingBook(null);
        } else {
            setData((prev) => [
                ...prev,
                {
                    ...values,
                    key: String(prev.length + 1),
                    orderId: prev.length + 1,
                },
            ]);
        }
        form.resetFields();
    };

    const handleCancelEdit = () => {
        setEditingBook(null);
        form.resetFields();
    };
    const handleDelete = () => {
        //check nếu không có sách nào được chọn
        if (!editingBook) {
            alert("Vui lòng chọn một cuốn sách từ bảng để xóa!");
            return;
        }

        //lọc mảng
        setData((prev) => {
            const newData = prev.filter((item) => item.key !== editingBook.key);
            return newData.map((item, index) => ({
                ...item,
                orderId: index + 1
            }));
        });
        setEditingBook(null);
        form.resetFields();
        alert("Xóa sách thành công!");
    };

    return (
        <div className="content-left" style={{ width: 400 }}>
            <Header style={{ backgroundColor: '#2298cb', padding: 10, marginBottom: 10, color: 'white', fontWeight: 'bold' }}>
                {editingBook ? 'Chỉnh sửa thông tin sách' : 'Nhập thông tin sách'}
            </Header>
            <Form
                name="basic"
                onFinish={onFinish}
                autoComplete="off"
                layout='vertical'
                form={form}
            >
                <Form.Item<FieldType> label="Tên Sách" name="bookName" rules={[{ required: true, message: 'Vui lòng nhập tên sách!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item<FieldType> label="Hình ảnh" name="image">
                    <Input />
                </Form.Item>
                <Form.Item<FieldType> label="Chuyên Mục" name="type" rules={[{ required: true, message: 'Vui lòng chọn chuyên mục!' }]}>
                    <Select options={[{ value: 'jack', label: 'Jack' }, { value: 'lucy', label: 'Lucy' }]} />
                </Form.Item>
                <Form.Item<FieldType> label="Giá tiền" name="price" rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}>
                    <InputNumber style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item<FieldType> label="Mô tả" name="description">
                    <Input.TextArea />
                </Form.Item>
                <Form.Item<FieldType> label="Tác giả" name="author" rules={[{ required: true, message: 'Vui lòng nhập tác giả!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item<FieldType> label="Email tác giả" name="email" rules={[{ required: true, message: 'Vui lòng nhập email!' }]}>
                    <Input />
                </Form.Item>
                <Form.Item<FieldType> label="Số điện thoại" name="phone" rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}>
                    <InputNumber style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit">
                            {editingBook ? 'Cập nhật' : 'Thêm sách mới'}
                        </Button>

                        {editingBook && (
                            <Button onClick={handleCancelEdit}>
                                Hủy
                            </Button>
                        )}

                        {editingBook && (
                            <Button danger onClick={handleDelete}
                                disabled={!editingBook}>
                                Xóa
                            </Button>
                        )}
                    </Space>
                </Form.Item>
            </Form >
        </div>
    );
}

export default BookForm;