export class EvidenceLineage {
  constructor(clock=()=>new Date().toISOString()){this.clock=clock;this.nodes=[]}
  add({supplierId,evidenceId,parentId=null,operation,actor}){if(!supplierId||!evidenceId||!operation||!actor)throw new Error('supplierId, evidenceId, operation, and actor are required');if(parentId&&!this.nodes.some(x=>x.id===parentId))throw new Error('parent lineage node not found');const node={id:`lin-${this.nodes.length+1}`,supplierId,evidenceId,parentId,operation,actor,at:this.clock()};this.nodes.push(node);return node}
  trace(id){const node=this.nodes.find(x=>x.id===id);if(!node)throw new Error('lineage node not found');const path=[];let current=node;while(current){path.unshift(current);current=current.parentId?this.nodes.find(x=>x.id===current.parentId):null}return path}
}
