import { useState, useCallback } from "react";

const MAX_FIELDS = 10;

const styles = {
  wrap: {
    padding: "1.5rem 0",
    fontFamily: "var(--font-sans, sans-serif)",
    maxWidth: 600,
  },
  title: {
    fontSize: 22,
    fontWeight: 500,
    color: "var(--color-text-primary)",
    margin: "0 0 4px",
  },
  sub: {
    fontSize: 14,
    color: "var(--color-text-secondary)",
    margin: "0 0 1.5rem",
  },
  fieldList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginBottom: 16,
  },
  fieldRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  inputWrap: {
    flex: 1,
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: "8px 40px 8px 12px",
    fontSize: 15,
    borderRadius: 8,
    border: "0.5px solid var(--color-border-secondary)",
    background: "var(--color-background-primary)",
    color: "var(--color-text-primary)",
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "inherit",
  },
  copyBtn: (copied) => ({
    position: "absolute",
    right: 8,
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 4,
    color: copied ? "var(--color-text-success)" : "var(--color-text-secondary)",
    display: "flex",
    alignItems: "center",
    borderRadius: 4,
  }),
  removeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 6,
    color: "var(--color-text-secondary)",
    display: "flex",
    alignItems: "center",
    borderRadius: 4,
    flexShrink: 0,
  },
  spacer: { width: 30 },
  addBtn: (disabled) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 16px",
    fontSize: 14,
    cursor: disabled ? "not-allowed" : "pointer",
    borderRadius: 8,
    border: "0.5px solid var(--color-border-secondary)",
    background: "var(--color-background-primary)",
    color: "var(--color-text-primary)",
    opacity: disabled ? 0.4 : 1,
  }),
  limitNote: {
    fontSize: 13,
    color: "var(--color-text-secondary)",
  },
};

function CopyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}

function CopyField({ id, isFirst, onRemove }) {
  const [value, setValue] = useState("");
  const [copied, setCopied] = useState(false);
  const [removHover, setRemovHover] = useState(false);

  const handleCopy = useCallback(() => {
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }, [value]);

  return (
    <div style={styles.fieldRow}>
      <div style={styles.inputWrap}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type something to copy…"
          aria-label="Text to copy"
          style={styles.input}
        />
        <button
          onClick={handleCopy}
          aria-label="Copy to clipboard"
          title="Copy to clipboard"
          style={styles.copyBtn(copied)}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>

      {isFirst ? (
        <div style={styles.spacer} />
      ) : (
        <button
          onClick={() => onRemove(id)}
          aria-label="Remove field"
          title="Remove field"
          style={{
            ...styles.removeBtn,
            color: removHover ? "var(--color-text-danger)" : "var(--color-text-secondary)",
            background: removHover ? "var(--color-background-danger)" : "none",
          }}
          onMouseEnter={() => setRemovHover(true)}
          onMouseLeave={() => setRemovHover(false)}
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}

let nextId = 1;

export default function ClickToCopyinator() {
  const [fields, setFields] = useState([{ id: nextId++ }]);

  const addField = () => {
    if (fields.length >= MAX_FIELDS) return;
    setFields((prev) => [...prev, { id: nextId++ }]);
  };

  const removeField = (id) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };

  const atMax = fields.length >= MAX_FIELDS;

  return (
    <div style={styles.wrap}>
      <h2 style={styles.title}>The Click to Copy-inator</h2>
      <p style={styles.sub}>Type in a field, then click the copy icon to copy it to your clipboard.</p>

      <div style={styles.fieldList}>
        {fields.map((field, i) => (
          <CopyField
            key={field.id}
            id={field.id}
            isFirst={i === 0}
            onRemove={removeField}
          />
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={addField} disabled={atMax} style={styles.addBtn(atMax)}>
          + Add field
        </button>
        {atMax && <span style={styles.limitNote}>Maximum of 10 fields reached.</span>}
      </div>
    </div>
  );
}
