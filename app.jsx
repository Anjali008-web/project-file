import { useState } from "react";

function App() {
  const [like, setLike] = useState(false);

  return (
    <div>
      <button onClick={() => setLike(!like)}>
        {like ? "👍":"👎"}
      </button>
    </div>
  );
}

export default App;
