import React, {useState} from "react";
import { motion } from "framer-motion";

const Text = () => {
  const [editMode, setEditMode] = useState(false);
  const [val, setVal] = useState("Double click to edit");

  return (
    <motion.div drag style={{ position: "absolute", cursor: "move" }}>
      {editMode ? (
        <input
          onDoubleClick={() => setEditMode(false)}
          value={val}
          onChange={(e) => setVal(e.target.value)}
        />
      ) : (
        <h1 onDoubleClick={() => setEditMode(true)}>{val}</h1>
      )}
    </motion.div>
  );
};

export default Text;