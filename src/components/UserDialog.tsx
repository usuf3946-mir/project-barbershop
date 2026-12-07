
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
  useApiUsers,
  useLocalUsers,
  useProjectDialog,
} from "../store/projectStore";

export default function UserDialog() {
  const open = useProjectDialog((state) => state.open);
  const user = useProjectDialog((state) => state.user);
  const target = useProjectDialog((state) => state.target);
  const closeDialog = useProjectDialog((state) => state.closeDialog);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (open) {
      setName(user?.name || "");

      if (user) {
        setImage("avatar" in user ? user.avatar : user.foto);
      } else {
        setImage("");
      }
    }
  }, [open, user]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) return;

    if (target === "api") {
      const body = {
        name,
        avatar: image,
      };

      if (user && "avatar" in user) {
        await useApiUsers.getState().editUser(user.id, body);
      } else {
        await useApiUsers.getState().addUser(body);
      }
    } else {
      const body = {
        name,
        foto: image,
      };

      if (user && "foto" in user) {
        useLocalUsers.getState().editUser(user.id, body);
      } else {
        useLocalUsers.getState().addUser(body);
      }
    }

    closeDialog();
  }

  return (
    <div className="popup-overlay" onClick={closeDialog}>
      <div
        className="popup-window"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-header">
          <h2>{user ? "Edit User" : "Add User"}</h2>

          <button
            className="popup-close"
            type="button"
            onClick={closeDialog}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {image && (
            <img
              className="preview-image"
              src={image}
              alt="Preview"
            />
          )}

          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <div className="popup-actions">
            <button
              type="button"
              className="cancel-action"
              onClick={closeDialog}
            >
              Cancel
            </button>

            <button type="submit" className="save-action">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
