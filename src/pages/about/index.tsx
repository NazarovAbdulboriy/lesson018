import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { memo, useState, type FormEvent } from "react";
import { api2 } from "../../api";

// useQuery - get
// useMutation - post, put, delete

const About = () => {
  const [text, setText] = useState("");
  const [editingItem, setEditingItem] = useState<any>(null);
  const queryClient = useQueryClient();

  console.log(editingItem);

  const { data } = useQuery({
    queryKey: ["xabar"],
    queryFn: () => api2.get("message").then((res) => res.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => api2.post("message", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["xabar"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api2.delete(`message/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["xabar"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      api2.put(`message/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["xabar"] });
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let message = {
      text,
    };
    if (editingItem) {
      // update
      updateMutation.mutate(
        { id: editingItem.id, data: message },
        { onSuccess: () => {
          setText("")
          setEditingItem(null)
        } }
      );
    } else {
      createMutation.mutate(message, { onSuccess: () => setText("") });
    }
  };

  const handleUpdate = (item: any) => {
    setEditingItem(item);
    setText(item.text);
  };

  return (
    <div className="container mx-auto">
      <form onSubmit={handleSubmit} action="">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border"
          type="text"
        />
        <button>send</button>
      </form>

      <div className="grid grid-cols-5 gap-3 mt-10">
        {data?.map((item: any) => (
          <div key={item.id} className="bg-gray-100 p-4 rounded-2xl">
            <p>{item.text}</p>
            <button onClick={() => handleUpdate(item)}>update</button>
            <button onClick={() => deleteMutation.mutate(item.id)}>
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(About);
