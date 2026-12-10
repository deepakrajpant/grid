// Loaded only after a verified administrator explicitly publishes a ranking.
export async function publishRanking({db,api,combine,isAdmin,onProgress=()=>{}}) {
  if(!isAdmin())throw Error('Verified administrator required.');
  const startedAt=new Date(),groups=[];let reads=0;
  for(const name of ['leaderboard','leaderboardDecJan','leaderboardAdditional']){
    const rows=[];let cursor;
    for(;;){
      const page=await api.getDocs(api.query(api.collection(db,name),api.orderBy(api.documentId()),...(cursor?[api.startAfter(cursor)]:[]),api.limit(100)));
      reads+=Math.max(1,page.size);rows.push(...page.docs.map(d=>({uid:d.id,...d.data()})));
      onProgress(reads);
      if(page.size<100)break;cursor=page.docs.at(-1);
      if(rows.length>20000)throw Error('Ranking publication exceeds the manual scan safety limit.');
    }
    groups.push(rows);
  }
  if(!isAdmin())throw Error('Administrator session changed.');
  const rows=combine(groups);
  await api.setDoc(api.doc(db,'rankingSnapshots','combined'),{schema:1,rows,scanStartedAt:startedAt,publishedAt:api.serverTimestamp(),sourceReads:reads,scoreSource:'browser'});
  return {rows,reads};
}
