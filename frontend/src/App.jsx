import { useState,useEffect } from 'react';
import './App.css'

function App() {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("formData");
    return saved ? JSON.parse(saved) : {
      tool: "",
      plan: "",
      spend: "",
      teamSize: "",
      useCase: "",
    };
  });

  useEffect (()=>{
    localStorage.setItem("formData",JSON.stringify(formData));
  },[formData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">AI Spend Analyzer</h1>
        <select name="tool" value={formData.tool} onChange={handleChange} className="w-full p-2 border rounded">
          <option value="" >Select tool</option>
          <option>ChatGpt</option>
          <option>Claude</option>
          <option>Github Copilot</option>
          <option>Gemini</option>
        </select>
        <select name="plan" value={formData.plan} onChange={handleChange} className="w-full p-2 border rounded">
          <option value="">Select Plan</option>
          <option>Free</option>
          <option>Pro</option>
          <option>Team</option>
          <option>Enterprise</option>
        </select>
        <input
          type="number"
          name="spend"
          placeholder="Monthly Spend($)"
          value={formData.spend}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="teamSize"
          placeholder="Team Size"
          value={formData.teamSize}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <select name="useCase" value={formData.useCase} onChange={handleChange} className="w-full p-2 border rounded">
          <option value="">Use Case</option>
          <option>Coding</option>
          <option>Writing</option>
          <option>Research</option>
          <option>Mixed</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Generate Audit</button>
      </form>
    </div>
  );
}

export default App;
