# Docs Page Structure

## Business Objectives
1. We need to have very precise and accurate documentation for the components when it comes to code, usage, principles, etc. This is 90% for LLMs to understand the way the Design System and the component works, so they can properly implement the interface. 

2. We need to have a way for humans to see the components, evaluate visually, their variations and make decisions on choosing components, props, etc.


## Requirements
Code snippets need to be 1:1 match with the component code. We need 100% accuracy. Right now, this is an evolving system, and it is inevitable that component code will change, and so will the docs. I want to reduce duplication, to reduce tech debt. DRY is good. 

Q1. Can we include the component file as a content block in the doc page?

Q2. Would it make sense to use something similar to KSS for Vue components for documentation? This would concentrate documentation on the code itself. And the LLM would just reference the code file.  
