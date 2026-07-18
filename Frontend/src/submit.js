// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const PARSE_URL = 'http://localhost:8000/pipelines/parse';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

// Small styled modal shown after a submit (success or error).
const ResultModal = ({ result, error, onClose }) => (
  <div className="vs-modal__overlay" onClick={onClose}>
    <div className="vs-modal" onClick={(e) => e.stopPropagation()}>
      <div className="vs-modal__header">
        {error ? 'Could not reach the backend' : 'Pipeline submitted'}
      </div>

      {error ? (
        <div className="vs-modal__error">{error}</div>
      ) : (
        <div className="vs-modal__body">
          <div className="vs-modal__row">
            <span className="vs-modal__key">Nodes</span>
            <span className="vs-modal__val">{result.num_nodes}</span>
          </div>
          <div className="vs-modal__row">
            <span className="vs-modal__key">Edges</span>
            <span className="vs-modal__val">{result.num_edges}</span>
          </div>
          <div className="vs-modal__row">
            <span className="vs-modal__key">Valid pipeline (DAG)</span>
            <span
              className={`vs-modal__val ${
                result.is_dag ? 'vs-modal__val--ok' : 'vs-modal__val--bad'
              }`}
            >
              {result.is_dag ? 'Yes — no cycles' : 'No — contains a cycle'}
            </span>
          </div>
        </div>
      )}

      <div className="vs-modal__footer">
        <button className="vs-submit" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  </div>
);

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch(PARSE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }
      setResult(await response.json());
    } catch (e) {
      setError(
        `${e.message}. Make sure the backend is running at ` +
          'http://localhost:8000 (uvicorn main:app --reload).'
      );
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setResult(null);
    setError(null);
  };

  return (
    <>
      <div className="vs-submit-bar">
        <button className="vs-submit" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Submitting…' : 'Submit Pipeline'}
        </button>
      </div>
      {(result || error) && (
        <ResultModal result={result} error={error} onClose={closeModal} />
      )}
    </>
  );
};
