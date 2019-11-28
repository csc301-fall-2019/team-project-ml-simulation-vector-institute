import React from 'react';
import './Rule.css';
import {ReactComponent as RemoveIcon} from '../remove.svg';

const Rule = ({ children, name, ruleType, columnName, onDropdownChange,
    onInputChange }) => <div className="Rule">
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
        <RemoveIcon className="RuleIcon" />
    </div>;

export default Rule;