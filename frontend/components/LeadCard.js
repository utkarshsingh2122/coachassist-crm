
export default function LeadCard({lead}){
 return (
  <div style={{border:'1px solid #ddd',padding:16,borderRadius:10}}>
    <h3>{lead.name}</h3>
    <p>{lead.phone}</p>
    <p>{lead.status}</p>
  </div>
 )
}
