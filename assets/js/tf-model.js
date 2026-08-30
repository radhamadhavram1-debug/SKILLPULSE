export async function trainDemandModel({epochs=10,onLog=()=>{}}={}){
  try{
    const tf=await import('https://esm.sh/@tensorflow/tfjs@4.22.0');
    const model=tf.sequential();model.add(tf.layers.dense({units:8,activation:'relu',inputShape:[2]}));model.add(tf.layers.dense({units:1}));
    model.compile({optimizer:tf.train.adam(.03),loss:'meanSquaredError'});
    const xs=tf.tensor2d([[0,20],[1,30],[2,42],[3,55],[4,64]]),ys=tf.tensor2d([[20],[30],[42],[55],[64]]);
    const history=await model.fit(xs,ys,{epochs,verbose:0,callbacks:{onEpochEnd:(epoch,logs)=>onLog({epoch:epoch+1,loss:logs.loss})}});
    return {model,loss:history.history.loss.at(-1)};
  }catch(error){onLog({error:String(error.message)});return {model:null,error};}
}
