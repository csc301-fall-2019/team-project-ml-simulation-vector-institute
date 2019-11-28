import React from 'react';
// import './Rule.css';

const Rule = ({name, ruleType, onDropdownChange }) => {
    return <div style={{ display: "flex" }}>
        <select name={name}
                value={ruleType || "type"}
                onChange={onDropdownChange}>
            <option value="type" disabled>Rule Type</option>
            <option value="prediction">Prediction</option>
            <option value="frequency">Frequency</option>
        </select>
        {name !== "resourceRules" &&
            <input
                type="text"
                name="columnName"
                placeholder="Column Name"
                // value={this.state.node.numberOfActors} 
                // onChange={}
            ></input>
        }
    </div>
};

export default Rule;