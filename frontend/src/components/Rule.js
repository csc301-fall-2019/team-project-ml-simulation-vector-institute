import React from 'react';
// import './Rule.css';

const Rule = ({ children, name, ruleType, columnName, onDropdownChange,
    onInputChange }) => <div style={{ display: "flex" }}>
        <select name={name}
                value={ruleType || "type"}
                onChange={onDropdownChange}>
            <option value="type" disabled>Rule Type</option>
            {children}
        </select>
        {name !== "resourceRules" &&
            <input
                type="text"
                name="columnName"
                placeholder="Column Name"
                value={columnName} 
                onChange={onInputChange}
            ></input>
        }
    </div>;

export default Rule;