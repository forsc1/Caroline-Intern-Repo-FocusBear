import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "./api.js";

export default function ApiDemo() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const controller = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => controller.current?.abort();
  }, []);

  async function sendRequest(redirect = false) {
    controller.current = new AbortController();

    setLoading(true);
    setMessage("");

    try {
      const response = await api.post(
        "/posts",
        {
          title: "Focus Bear",
          body: "Testing an Axios POST request",
          userId: 1
        },
        {
          signal: controller.current.signal,
          params: { source: "onboarding" }
        }
      );

      setMessage(`Success! Created post ID: ${response.data.id}`);

      if (redirect && response.status === 201) {
        navigate("/profile");
      }

    } catch (error) {
      if (axios.isCancel(error)) {
        setMessage("Request cancelled.");

      } else if (
        error.code === "ECONNABORTED" ||
        error.code === "ETIMEDOUT"
      ) {
        setMessage("Request timed out.");

      } else {
        setMessage("API request failed.");
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-bold text-amber-950">
        Axios API Demo
      </h2>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => sendRequest(false)}
          disabled={loading}
          className="rounded-lg bg-orange-600 p-3 text-white"
        >
          Send POST Request
        </button>

        <button
          onClick={() => sendRequest(true)}
          disabled={loading}
          className="rounded-lg bg-amber-800 p-3 text-white"
        >
          Send and Redirect
        </button>

        <button
          onClick={() => controller.current?.abort()}
          disabled={!loading}
          className="rounded-lg bg-stone-600 p-3 text-white"
        >
          Cancel
        </button>
      </div>

      <p className="mt-4" role="status">
        {loading ? "Sending request..." : message}
      </p>
    </div>
  );
}