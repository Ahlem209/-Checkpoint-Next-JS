async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}
// import styles from "./page.module.css";
export default async function Page() {
  const data = await getData();

  return (
    <div>
      <h1>Data</h1>
      {data.map((item: any) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
}