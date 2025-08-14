import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { memo, useState, type FormEvent } from "react";
import { api2 } from "../../api";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
interface Phone {
  id?: string;
  title: string;
  price: string;
  storage: string;
  ram: string;
  brand: string;
}

const Phone = () => {
  const [formData, setFormData] = useState<Phone>({
    title: "",
    price: "",
    storage: "",
    ram: "",
    brand: "",
  });
  const [editingItem, setEditingItem] = useState<Phone | null>(null);
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["phones"],
    queryFn: () => api2.get("phone").then((res) => res.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: Phone) => api2.post("phone", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["phones"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api2.delete(`phone/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["phones"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Phone }) =>
      api2.put(`phone/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["phones"] });
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingItem) {
      updateMutation.mutate(
        { id: editingItem.id!, data: formData },
        {
          onSuccess: () => {
            resetForm();
          },
        }
      );
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => resetForm(),
      });
    }
  };

  const handleUpdate = (item: Phone) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      price: item.price,
      storage: item.storage,
      ram: item.ram,
      brand: item.brand,
    });
  };

  const resetForm = () => {
    setFormData({ title: "", price: "", storage: "", ram: "", brand: "" });
    setEditingItem(null);
  };

  return (
    <div className="container mx-auto p-4"><br /><br />
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 flex-wrap mb-6 justify-center"
      >
        <input
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="border  p-2 rounded-xl"
          placeholder="Title"
        />
        <input
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          className="border p-2 rounded-xl"
          placeholder="Price"
        />
        <input
          value={formData.storage}
          onChange={(e) =>
            setFormData({ ...formData, storage: e.target.value })
          }
          className="border p-2 rounded-xl"
          placeholder="Storage"
        />
        <input
          value={formData.ram}
          onChange={(e) => setFormData({ ...formData, ram: e.target.value })}
          className="border p-2 rounded-xl"
          placeholder="RAM"
        />
        <input
          value={formData.brand}
          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
          className="border p-2 rounded-xl"
          placeholder="Brand"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editingItem ? "Update" : "Add"}
        </button>
      </form>

      <div className="grid grid-cols-4 gap-4">
        {data?.map((item: Phone) => (
          <div
            key={item.id}
            className="p-4 rounded-xl shadow-[10px_10px_5px_0px_rgba(178,171,171,0.75)] bg-[#e6f2e6] border-[3px] border-[#b2d6b2]"
          >
            <p>
              <b>Title:</b> {item.title}
            </p>
            <p>
              <b>Price:</b> ${item.price}
            </p>
            <p>
              <b>Storage:</b> {item.storage}
            </p>
            <p>
              <b>RAM:</b> {item.ram}
            </p>
            <p>
              <b>Brand:</b> {item.brand}
            </p>
            <div className="flex gap-2  mt-2">
              <button
                onClick={() => handleUpdate(item)}
                className=" px-2 py-1 rounded hover:scale-120 duration-300 hover:border "
              >
                <FaRegEdit />
              </button>
              <button
                onClick={() => deleteMutation.mutate(item.id!)}
                className="  px-2 py-1 rounded hover:scale-120 duration-300 hover:border"
              >
                <MdDelete />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Phone);
