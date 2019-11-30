class ProcessNode {
    constructor(id, elementType, distribution, distributionParameters,
        numberOfActors, queueType, priorityFunction, children,
        patients = {}, priorityType, nodeRules = [], resourceRules = [],
        processing = {}, predictedChildren) {
      this.id = id;
      this.elementType = elementType;
      this.distribution = distribution;
      this.distributionParameters = distributionParameters;
      this.numberOfActors = numberOfActors;
      this.queueType = queueType;
      this.priorityFunction = priorityFunction;
      this.children = children;
      this.patients = JSON.parse(JSON.stringify(patients));
      this.processing = JSON.parse(JSON.stringify(processing));
      this.priorityType = priorityType;
      this.nodeRules = nodeRules;
      this.resourceRules = resourceRules;
      this.predictedChildren = predictedChildren;
    }
  }

export default ProcessNode;
