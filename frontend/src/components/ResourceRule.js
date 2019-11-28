import React from 'react';
import Rule from './Rule';

const NodeRule = ({ ruleType, onDropdownChange }) => <Rule
        name="resourceRules"
        ruleType={ruleType}
        onDropdownChange={onDropdownChange}
    >
        <option value="firstComeFirstServe">First Come First Serve</option>
    </Rule>;

export default NodeRule;