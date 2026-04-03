export default async function ProductPage({params: {id}}: { params: { id: string } }) {
    return <div>Product {id}</div>;
}