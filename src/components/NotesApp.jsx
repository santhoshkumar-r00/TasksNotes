import { useEffect, useState } from "react";

function NotesApp() {
  const [form, setForm] = useState(false);
  const [notesData, setNotesData] = useState({ title: "", description: "" });
  const [getNotesData, setGetNotesData] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [today, setToday] = useState(new Date());

  const formDisplay = () => {
    setForm(true);
  };

  const notesDataHandling = (e) => {
    setNotesData({ ...notesData, [e.target.name]: e.target.value });
  };

  const submitNotes = () => {
    if (notesData.title !== "" && notesData.description !== "") {
      const newNotes = {
        id: Date.now(),
        title: notesData.title,
        description: notesData.description,
      };
      setGetNotesData([...getNotesData, newNotes]);
      setNotesData({ title: " ", description: " " });
      setForm(false);
    } else {
      alert("please fill all field!..");
    }
  };

  const deleteNote = (id) => {
    const updateList = getNotesData.filter((note) => note.id !== id);
    setGetNotesData(updateList);
  };

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(getNotesData));
  }, [getNotesData]);

  return (
    <div>
      <br />
      <div className="container">
        {form ? (
          <div className="container-body">
            <div className="mb-3">
              <label htmlFor="exampleFormControlInput1" className="form-label">
                Title
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleFormControlInput1"
                placeholder="Title..."
                name="title"
                value={notesData.title}
                onChange={notesDataHandling}
              />
            </div>
            <div className="mb-3">
              <label
                htmlFor="exampleFormControlTextarea1"
                className="form-label"
              >
                Description
              </label>
              <textarea
                className="form-control"
                id="exampleFormControlTextarea1"
                rows="3"
                name="description"
                value={notesData.description}
                onChange={notesDataHandling}
              />
            </div>
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={submitNotes}
            >
              Submit Notes
            </button>
          </div>
        ) : (
          <button
            id="note-container"
            style={{
              width: "250px",
              height: "200px",
              border: "3px,solid,blue",
              padding: "20px",
              margin: "30px",
              background: "rgb(61, 59, 59)",
              color: "aquamarine",
            }}
            onClick={formDisplay}
          >
            Add Notes
          </button>
        )}

        <div>
          {getNotesData.map((note, index) => (
            <div
              className="card"
              style={{
                width: "18rem",
                display: "inline-block",
                marginRight: "30px",
                margin: "auto",
                marginTop: "20px",
                borderRadius: "10px",
              }}
              key={index}
            >
              <div className="card-body" key={note.id}>
                <h3 className="card-title">{note.title}</h3>
                <p className="card-text">{note.description}</p>
                <p className="date-time">
                  {today.toISOString().split("T")[0]}/
                  {today.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <button onClick={() => deleteNote(note.id)} id="note-delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NotesApp;
