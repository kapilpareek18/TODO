type InputProps = {
  inputValue: string;

  handleChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;

  handleAdd: () => void;
};

export default function TodoInput({
  inputValue,
  handleChange,
  handleAdd,
}: InputProps) {
  return (
    <div className="todoInputBox">
      <input
        type="text"
        placeholder="Write your task..."
        value={inputValue}
        onChange={handleChange}
      />

      <button onClick={handleAdd}>
        Add Task
      </button>
    </div>
  );
}