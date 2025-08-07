import React, { useState } from "react";

const topics = [
  "Polity",
  "History",
  "Geography",
  "Economics",
  "Current Affairs",
];

const columns = ["QUANTS", "LOGICAL REASONING/DI", "VARC", "GENERAL"];
export default function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [todos, setTodos] = useState({
    QUANTS: [],
    "LOGICAL REASONING/DI": [],
    VARC: [],
    GENERAL: []
  });
  const [newTodos, setNewTodos] = useState({
    QUANTS: "",
    "LOGICAL REASONING/DI": "",
    VARC: "",
    GENERAL: ""
  });
  const [calculator, setCalculator] = useState({
    display: "0",
    previousValue: null,
    operation: null,
    waitingForOperand: false
  });

  // Update clock every second
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    alert("Searching for: " + searchTerm);
  };

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
  };

  const addTodo = (e, column) => {
    e.preventDefault();
    if (newTodos[column].trim()) {
      setTodos(prev => ({
        ...prev,
        [column]: [...prev[column], { 
          id: Date.now(), 
          text: newTodos[column], 
          completed: false,
          date: selectedDate
        }]
      }));
      setNewTodos(prev => ({ ...prev, [column]: "" }));
    }
  };

  const toggleTodo = (id, column) => {
    setTodos(prev => ({
      ...prev,
      [column]: prev[column].map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    }));
  };

  const deleteTodo = (id, column) => {
    setTodos(prev => ({
      ...prev,
      [column]: prev[column].filter(todo => todo.id !== id)
    }));
  };

  const handleCalculator = (value) => {
    if (typeof value === 'number') {
      if (calculator.waitingForOperand) {
        setCalculator({
          ...calculator,
          display: String(value),
          waitingForOperand: false
        });
      } else {
        setCalculator({
          ...calculator,
          display: calculator.display === "0" ? String(value) : calculator.display + value
        });
      }
    } else {
      switch (value) {
        case 'C':
          setCalculator({
            display: "0",
            previousValue: null,
            operation: null,
            waitingForOperand: false
          });
          break;
        case '=':
          if (calculator.previousValue !== null && calculator.operation) {
            const prev = parseFloat(calculator.previousValue);
            const current = parseFloat(calculator.display);
            let result;
            switch (calculator.operation) {
              case '+': result = prev + current; break;
              case '-': result = prev - current; break;
              case '*': result = prev * current; break;
              case '/': result = prev / current; break;
              default: return;
            }
            setCalculator({
              display: String(result),
              previousValue: null,
              operation: null,
              waitingForOperand: true
            });
          }
          break;
        default:
          if (calculator.operation && !calculator.waitingForOperand) {
            const prev = parseFloat(calculator.previousValue || calculator.display);
            const current = parseFloat(calculator.display);
            let result;
            switch (calculator.operation) {
              case '+': result = prev + current; break;
              case '-': result = prev - current; break;
              case '*': result = prev * current; break;
              case '/': result = prev / current; break;
              default: result = current;
            }
            setCalculator({
              display: String(result),
              previousValue: String(result),
              operation: value,
              waitingForOperand: true
            });
          } else {
            setCalculator({
              ...calculator,
              previousValue: calculator.display,
              operation: value,
              waitingForOperand: true
            });
          }
      }
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Study Vault</h1>

      {/* Live Clock */}
      <div style={{ 
        textAlign: "center", 
        marginBottom: "20px",
        fontSize: "18px",
        fontWeight: "bold",
        color: "#333"
      }}>
        🕐 {currentTime.toLocaleTimeString()}
      </div>

      {/* Date Selector */}
      <div style={{ 
        textAlign: "center", 
        marginBottom: "20px"
      }}>
        <label style={{ marginRight: "10px", fontWeight: "bold" }}>📅 Select Date: </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ 
            padding: "5px", 
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
      </div>

      {/* Daily To-Do List Section */}
      <div style={{ 
        backgroundColor: "#fff3cd", 
        padding: "20px", 
        borderRadius: "10px", 
        marginBottom: "30px",
        border: "2px solid #ffc107"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "15px", color: "#856404" }}>
          📝 Daily To-Do List
        </h2>
        
        {/* 4 Column Layout */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(4, 1fr)", 
          gap: "15px",
          marginBottom: "20px"
        }}>
          {columns.map(column => (
            <div key={column} style={{
              backgroundColor: "#f8f9fa",
              padding: "15px",
              borderRadius: "8px",
              border: "1px solid #dee2e6"
            }}>
              <h3 style={{ 
                textAlign: "center", 
                marginBottom: "10px", 
                fontSize: "14px",
                color: "#495057",
                fontWeight: "bold"
              }}>
                {column}
              </h3>
              
              <form onSubmit={(e) => addTodo(e, column)} style={{ marginBottom: "10px" }}>
                <input
                  type="text"
                  placeholder="Add task..."
                  value={newTodos[column]}
                  onChange={(e) => setNewTodos(prev => ({ ...prev, [column]: e.target.value }))}
                  style={{ 
                    padding: "6px", 
                    width: "100%", 
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                    fontSize: "12px",
                    marginBottom: "5px"
                  }}
                />
                <button 
                  type="submit" 
                  style={{ 
                    width: "100%",
                    padding: "6px",
                    backgroundColor: "#28a745",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "12px"
                  }}
                >
                  Add
                </button>
              </form>

              <div style={{ maxHeight: "150px", overflowY: "auto" }}>
                {todos[column].filter(todo => todo.date === selectedDate).length === 0 ? (
                  <p style={{ 
                    textAlign: "center", 
                    color: "#6c757d", 
                    fontStyle: "italic",
                    fontSize: "11px",
                    margin: "10px 0"
                  }}>
                    No tasks for selected date
                  </p>
                ) : (
                  todos[column]
                    .filter(todo => todo.date === selectedDate)
                    .map(todo => (
                    <div 
                      key={todo.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "8px",
                        margin: "3px 0",
                        backgroundColor: todo.completed ? "#d4edda" : "#ffffff",
                        borderRadius: "4px",
                        border: "1px solid #dee2e6",
                        fontSize: "11px"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
                        <input
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => toggleTodo(todo.id, column)}
                          style={{ marginRight: "8px", cursor: "pointer" }}
                        />
                        <span 
                          style={{
                            textDecoration: todo.completed ? "line-through" : "none",
                            color: todo.completed ? "#6c757d" : "#000",
                            wordBreak: "break-word"
                          }}
                        >
                          {todo.text}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteTodo(todo.id, column)}
                        style={{
                          backgroundColor: "#dc3545",
                          color: "white",
                          border: "none",
                          borderRadius: "3px",
                          padding: "3px 6px",
                          cursor: "pointer",
                          fontSize: "10px",
                          marginLeft: "5px"
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Simple Calculator */}
      <div style={{ 
        backgroundColor: "#f8f9fa", 
        padding: "15px", 
        borderRadius: "10px", 
        marginBottom: "30px",
        border: "1px solid #dee2e6",
        maxWidth: "200px",
        margin: "0 auto 30px auto"
      }}>
        <h3 style={{ textAlign: "center", marginBottom: "10px", color: "#495057" }}>
          🧮 Calculator
        </h3>
        
        <div style={{
          backgroundColor: "#000",
          color: "#0f0",
          padding: "10px",
          borderRadius: "5px",
          textAlign: "right",
          marginBottom: "10px",
          fontSize: "18px",
          fontFamily: "monospace",
          minHeight: "30px"
        }}>
          {calculator.display}
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "5px" }}>
          {['C', '/', '*', '-', '7', '8', '9', '+', '4', '5', '6', '+', '1', '2', '3', '=', '0', '0', '.', '='].map((btn, idx) => (
            btn !== '0' || idx === 16 ? (
              <button
                key={idx}
                onClick={() => handleCalculator(isNaN(btn) ? btn : parseInt(btn))}
                style={{
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "3px",
                  backgroundColor: isNaN(btn) ? "#007bff" : "#fff",
                  color: isNaN(btn) ? "white" : "black",
                  cursor: "pointer",
                  fontSize: "14px",
                  gridColumn: btn === '0' && idx === 16 ? "span 2" : "span 1"
                }}
              >
                {btn}
              </button>
            ) : null
          ))}
        </div>
      </div>

      <form onSubmit={handleSearch} style={{ textAlign: "center", marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Search for a topic..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />
        <button type="submit" style={{ marginLeft: 10, padding: "8px 12px" }}>
          Search
        </button>
      </form>

      <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
        {topics.map((topic) => (
          <div
            key={topic}
            onClick={() => handleTopicClick(topic)}
            style={{
              cursor: "pointer",
              padding: "10px 15px",
              border: "1px solid #aaa",
              borderRadius: 8,
              backgroundColor: selectedTopic === topic ? "#d3bfa0" : "#f9f5f1",
              userSelect: "none",
            }}
          >
            {topic}
          </div>
        ))}
      </div>

      {selectedTopic && (
        <div style={{ marginTop: 30, textAlign: "center" }}>
          <h2>{selectedTopic} - Quiz Types</h2>
          <button style={{ margin: 10, padding: "8px 15px" }}>Conceptual Quiz</button>
          <button style={{ margin: 10, padding: "8px 15px" }}>Rote Quiz</button>
        </div>
      )}

      <p style={{ marginTop: 40, textAlign: "center" }}>
        Watch videos from{" "}
        <a href="https://www.youtube.com/@StudyIQEducationLtd" target="_blank" rel="noreferrer" style={{ color: "blue" }}>
          Study IQ
        </a>
      </p>
    </div>
  );
}