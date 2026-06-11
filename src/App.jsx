import { useState } from "react";

export default function App() {
  const [foods, setFoods] = useState(["ข้าวผัด"]);
  const [food, setFood] = useState("");

  const editFood = (index) => {
    const newFood = prompt("แก้ไขอาหาร", foods[index]);

    if (newFood) {
      const list = [...foods];
      list[index] = newFood;
      setFoods(list);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Grab Food</h1>

      <input
        type="text"
        value={food}
        onChange={(e) => setFood(e.target.value)}
        placeholder="เพิ่มรายการอาหาร"
      />

      <button onClick={() => setFoods([...foods, food])}>
        เพิ่ม
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {foods.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => editFood(index)}>
              แก้ไข
            </button>

            <button
              onClick={() =>
                setFoods(foods.filter((_, i) => i !== index))
              }
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}