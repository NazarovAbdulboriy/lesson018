import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { memo, useState, type FormEvent } from "react";
import { api2 } from "../../api";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";

// useQuery - get
// useMutation - post, put, delete

const Country = () => {
  const [formData, setFormData] = useState({
    name: "",
    capital: "",
    population: "",
    area: "",
  });
  const [editingItem, setEditingItem] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["country"],
    queryFn: () => api2.get("country").then((res) => res.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => api2.post("country", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["country"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api2.delete(`country/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["country"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      api2.put(`country/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["country"] });
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingItem) {
      updateMutation.mutate(
        { id: editingItem.id, data: formData },
        {
          onSuccess: () => {
            setFormData({ name: "", capital: "", population: "", area: "" });
            setEditingItem(null);
          },
        }
      );
    } else {
      createMutation.mutate(formData, {
        onSuccess: () =>
          setFormData({ name: "", capital: "", population: "", area: "" }),
      });
    }
  };

  const handleUpdate = (item: any) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      capital: item.capital,
      population: item.population,
      area: item.area,
    });
  };

  return (
    <div className="container mx-auto p-4"><br /><br />
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 flex-wrap mb-6 justify-center"
      >
        <input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border p-2 rounded-xl"
          placeholder="Name"
        />
        <input
          value={formData.capital}
          onChange={(e) =>
            setFormData({ ...formData, capital: e.target.value })
          }
          className="border p-2 rounded-xl"
          placeholder="Capital"
        />
        <input
          value={formData.population}
          onChange={(e) =>
            setFormData({ ...formData, population: e.target.value })
          }
          className="border p-2 rounded-xl"
          placeholder="Population"
        />
        <input
          value={formData.area}
          onChange={(e) => setFormData({ ...formData, area: e.target.value })}
          className="border p-2 rounded-xl"
          placeholder="Area"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editingItem ? "Update" : "Add"}
        </button>
      </form>

      <div className="grid grid-cols-4 gap-4">
        {data?.map((item: any) => (
          <div
            key={item.id}
            className="p-4 rounded-xl shadow-[10px_10px_5px_0px_rgba(178,171,171,0.75)] bg-[#e6f2e6] border-[3px] border-[#b2d6b2]"
          >
            <p><b>Name:</b> {item.name}</p>
            <p><b>Capital:</b> {item.capital}</p>
            <p><b>Population:</b> {item.population}</p>
            <p><b>Area:</b> {item.area} km²</p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleUpdate(item)}
                className="px-2 py-1 rounded hover:scale-120 duration-300 hover:border"
              >
                <FaRegEdit />
              </button>
              <button
                onClick={() => deleteMutation.mutate(item.id!)}
                className="px-2 py-1 rounded hover:scale-120 duration-300 hover:border"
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

export default memo(Country);
