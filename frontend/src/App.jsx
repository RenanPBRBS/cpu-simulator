import { useState } from "react";

function App() {

    const [code, setCode] = useState(
`LOAD A 50
STORE A 0
READ B 0
PRINT B`
    );

    const [result, setResult] = useState(null);

    async function runCode() {

        const response = await fetch(
            "http://localhost:3000/execute",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ code })
            }
        );

        const data = await response.json();

        setResult(data);
    }

    return (
        <div style={{
            background: "#0d1117",
            color: "white",
            minHeight: "100vh",
            padding: "20px",
            fontFamily: "monospace"
        }}>

            <h1>CPU Simulator V4</h1>

            <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                style={{
                    width: "100%",
                    height: "200px",
                    background: "#161b22",
                    color: "#00ff88",
                    border: "1px solid #30363d",
                    padding: "10px"
                }}
            />

            <br /><br />

            <button
                onClick={runCode}
                style={{
                    padding: "10px 20px",
                    background: "#238636",
                    color: "white",
                    border: "none",
                    cursor: "pointer"
                }}
            >
                RUN
            </button>

            {
                result && (
                    <div style={{ marginTop: "30px" }}>

                        <h2>REGISTRADORES</h2>

                        <pre>
                            {JSON.stringify(
                                result.registers,
                                null,
                                2
                            )}
                        </pre>

                        <h2>MEMÓRIA RAM</h2>

                        <pre>
                            {JSON.stringify(
                                result.memory,
                                null,
                                2
                            )}
                        </pre>

                        <h2>STACK</h2>

                        <pre>
                            {JSON.stringify(
                                result.stack,
                                null,
                                2
                            )}
                        </pre>

                        <h2>OUTPUT</h2>

                        <pre>
                            {result.output.join("\n")}
                        </pre>

                    </div>
                )
            }

        </div>
    );
}

export default App;