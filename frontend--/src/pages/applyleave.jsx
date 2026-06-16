import { useState } from "react";
import axios from "axios";

function ApplyLeave() {
  const [name, setName] = useState("");

  const submitForm = async () => {
    await axios.post(
      "http://localhost:5000/api/leaves",
      {
        employeeName: name
      }
    );

    alert("Leave Applied");
  };

  return (
    <div>
      <h2>Apply Leave</h2>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button onClick={submitForm}>
        Apply
      </button>
    </div>
  );
}

export default ApplyLeave;