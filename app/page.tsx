import Image from "next/image";
import Todo from "../components/Todo";
import ProductServer from "@/components/ProductServer";

export default function Home() {
  return (
    <div className="">
      <h1>Home</h1>
      <ProductServer/>

      <Todo></Todo>
    </div>
  )
}
