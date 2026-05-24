type TodoProps = {
  arrayList: string[];

  handleDelete: (
    index: number
  ) => void;

  handleFetch: (
    todo: string,
    index: number
  ) => void;
};

export default function TodoItems({
  arrayList,
  handleDelete,
  handleFetch,
}: TodoProps) {
  return (
    <ul>
      {arrayList.map(
        (todo, index) => (
          <li key={index}>
            {todo}

            <div className="buttonGroup">
              <button
                className="fetchBtn"
                onClick={() =>
                  handleFetch(
                    todo,
                    index
                  )
                }
              >
                Patch
              </button>

              <button
                className="deleteBtn"
                onClick={() =>
                  handleDelete(index)
                }
              >
                Delete
              </button>
            </div>
          </li>
        )
      )}
    </ul>
  );
}