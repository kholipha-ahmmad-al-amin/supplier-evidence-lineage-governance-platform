import express from 'express';import {EvidenceLineage} from './domain.mjs';
const app=express();const lineage=new EvidenceLineage();app.use(express.json());
app.get('/health',(_,res)=>res.json({status:'ok',service:'supplier-evidence-lineage-governance-platform'}));
app.post('/lineage-nodes',(req,res)=>{try{res.status(201).json(lineage.add(req.body))}catch(error){res.status(400).json({error:error.message})}});
app.get('/lineage-nodes',(_,res)=>res.json({items:lineage.nodes}));
app.get('/lineage-nodes/:id/trace',(req,res)=>{try{res.json({items:lineage.trace(req.params.id)})}catch(error){res.status(404).json({error:error.message})}});
app.listen(process.env.PORT||39000,'0.0.0.0');
