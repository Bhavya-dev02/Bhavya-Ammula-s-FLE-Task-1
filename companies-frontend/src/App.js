import React, {useEffect, useState} from "react";
import axios from "axios";

const CompanyCards = () => {
  const [companies, setCompanies] = useState({
    top: [], mid: [], startups: [],
  });

  const [filters, setFilters] = useState({
    category: "", location: "", industry: "", employees: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: "", category: "", location: "", industry: "", employees: "",
  });

  const categories = [{value: "", label: "All Categories"}, {
    value: "top-level",
    label: "Top Level"
  }, {value: "mid-level", label: "Mid Level"}, {value: "startup", label: "Startup"},];

  useEffect(() => {
    fetchCompanies();
  }, [filters]);

  const fetchCompanies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/companies/allcompanies", {
        params: {
          category: filters.category,
          location: filters.location,
          industry: filters.industry,
          minEmployees: filters.employees,
          t: Date.now(),
        }, headers: {
          "Cache-Control": "no-cache",
        },
      });

      const all = res.data.sort((a, b) => (b._id > a._id ? 1 : -1));

      setCompanies({
        top: all.filter((c) => c.category === "top-level"),
        mid: all.filter((c) => c.category === "mid-level"),
        startups: all.filter((c) => c.category === "startup"),
      });
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFilters((prev) => ({...prev, [name]: value}));
  };
  const handleNewCompanyChange = (e) => {
    const {name, value} = e.target;
    setNewCompany((prev) => ({...prev, [name]: value}));
  };

  const handleSaveCompany = async () => {
    try {
      await axios.post("http://localhost:5000/companies/createcompany", newCompany);
      setShowForm(false);
      setNewCompany({name: "", category: "", location: "", industry: "", employees: ""});
      fetchCompanies();
    } catch (err) {
      console.error("Error creating company:", err);
    }
  };

  const renderRow = (title, data) => (<div style={{marginBottom: "40px"}}>
    <h2 style={{margin: "0 0 16px 8px", fontSize: "22px"}}>{title}</h2>
    <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "16px",
          padding: "8px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="hide-scrollbar"
    >
      {data.map((c) => (<div
          key={c._id}
          style={{
            minWidth: "280px",
            borderRadius: "12px",
            background: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            flexShrink: 0,
          }}
      >
        <div
            style={{
              height: "120px",
              background: "#f57c00",
              borderTopLeftRadius: "12px",
              borderTopRightRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "40px",
            }}
        >
          🏢
        </div>
        <div style={{padding: "16px"}}>
          <h3 style={{margin: "0 0 8px 0", fontSize: "18px"}}>{c.name}</h3>
          <p style={{margin: "4px 0"}}>
            <b>Industry:</b> {c.industry}
          </p>
          <p style={{margin: "4px 0"}}>
            <b>Location:</b> {c.location}
          </p>
          <p style={{margin: "4px 0"}}>
            <b>Employees:</b> {c.employees || "N/A"}
          </p>
          <button
              style={{
                marginTop: "12px",
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "6px",
                cursor: "pointer",
                background: "#fff",
              }}
          >
            View Details
          </button>
        </div>
      </div>))}
    </div>
  </div>);

  return (<div style={{padding: "20px", background: "#f8f9fa"}}>
    <div
        style={{
          marginBottom: "30px",
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          background: "#fff",
          padding: "16px",
          borderRadius: "12px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
          alignItems: "center",
          justifyContent: "space-between",
        }}
    >
      <div style={{display: "flex", gap: "12px", flex: 1}}>
        <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              outline: "none",
              fontSize: "14px",
              cursor: "pointer",
              flex: "1",
              minWidth: "160px",
              transition: "border 0.2s, box-shadow 0.2s",
            }}
        >
          {categories.map((cat) => (<option key={cat.value} value={cat.value}>
            {cat.label}
          </option>))}
        </select>

        <input
            type="text"
            name="location"
            placeholder="Location"
            value={filters.location}
            onChange={handleChange}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              outline: "none",
              fontSize: "14px",
              flex: "1"
            }}
        />

        <input
            type="text"
            name="industry"
            placeholder="Industry"
            value={filters.industry}
            onChange={handleChange}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              outline: "none",
              fontSize: "14px",
              flex: "1"
            }}
        />

        <input
            type="number"
            name="employees"
            placeholder="Min Employees"
            value={filters.employees}
            onChange={handleChange}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              outline: "none",
              fontSize: "14px",
              width: "180px"
            }}
        />
      </div>

      <button
          onClick={() => setShowForm((prev) => !prev)}
          style={{
            padding: "10px 16px",
            cursor: "pointer",
            backgroundColor: "#4caf50",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
      >
        Add Company
      </button>
    </div>

    {renderRow("Top Level Companies", companies.top)}
    {renderRow("Mid Level Companies", companies.mid)}
    {renderRow("Startups", companies.startups)}
    {showForm && (<div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff", padding: "30px", borderRadius: "12px", width: "400px", position: "relative"
      }}>
        <h2 style={{marginBottom: "20px"}}>Add New Company</h2>
        <input type="text" name="name" placeholder="Company Name" value={newCompany.name}
               onChange={handleNewCompanyChange}
               style={{width: "85%", marginBottom: "10px", padding: "10px"}}/>
        <select name="category" value={newCompany.category} onChange={handleNewCompanyChange}
                style={{width: "91%", marginBottom: "10px", padding: "10px"}}>
          {categories.map((cat) => (<option key={cat.value} value={cat.value}>{cat.label}</option>))}
        </select>
        <input type="text" name="location" placeholder="Location" value={newCompany.location}
               onChange={handleNewCompanyChange}
               style={{width: "85%", marginBottom: "10px", padding: "10px"}}/>
        <input type="text" name="industry" placeholder="Industry" value={newCompany.industry}
               onChange={handleNewCompanyChange}
               style={{width: "85%", marginBottom: "10px", padding: "10px"}}/>
        <input type="number" name="employees" placeholder="Employees" value={newCompany.employees}
               onChange={handleNewCompanyChange}
               style={{width: "85%", marginBottom: "20px", padding: "10px"}}/>

        <div style={{display: "flex", justifyContent: "center", gap: "10px"}}>
          <button onClick={() => setShowForm(false)} style={{
            padding: "10px 16px", borderRadius: "6px", border: "1px solid #ccc", cursor: "pointer"
          }}>Cancel
          </button>
          <button onClick={handleSaveCompany} style={{
            padding: "10px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#4caf50",
            color: "#fff",
            cursor: "pointer"
          }}>Save
          </button>
        </div>
      </div>
    </div>)}
  </div>);
};

export default CompanyCards;