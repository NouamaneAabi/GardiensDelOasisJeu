class Vehicle{
  static debug=false;
  constructor(x,y,maxSpeed=4,maxForce=.2){this.pos=createVector(x,y);this.vel=p5.Vector.random2D().mult(maxSpeed*.35);this.acc=createVector(0,0);this.maxSpeed=maxSpeed;this.maxForce=maxForce;this.r=14;this.lastForce=createVector(0,0);this.wanderTheta=random(TWO_PI)}
  applyForce(f){this.acc.add(f);this.lastForce.set(f)}
  steer(desired){const f=p5.Vector.sub(desired,this.vel);f.limit(this.maxForce);return f}
  seek(target){const p=target.pos||target;const d=p5.Vector.sub(p,this.pos);if(d.magSq()<1)return createVector(0,0);d.setMag(this.maxSpeed);return this.steer(d)}
  arrive(target,slow=110){const p=target.pos||target;const d=p5.Vector.sub(p,this.pos);const m=d.mag();if(m<1)return createVector(0,0);d.setMag(m<slow?this.maxSpeed*m/slow:this.maxSpeed);return this.steer(d)}
  flee(target){const p=target.pos||target;const d=p5.Vector.sub(this.pos,p);if(d.magSq()<1)return d;d.setMag(this.maxSpeed);return this.steer(d)}
  pursue(target){const lead=Math.min(24,p5.Vector.dist(this.pos,target.pos)/Math.max(1,this.maxSpeed));return this.seek(p5.Vector.add(target.pos,p5.Vector.mult(target.vel,lead)))}
  evade(target){const f=this.pursue(target);f.mult(-1);return f}
  wander(){const forward=this.vel.magSq()>1?this.vel.copy().normalize():createVector(1,0);const center=p5.Vector.add(this.pos,p5.Vector.mult(forward,65));this.wanderTheta+=random(-.18,.18);const point=p5.Vector.add(center,createVector(Math.cos(this.wanderTheta)*34,Math.sin(this.wanderTheta)*34));return this.seek(point)}
  avoid(obstacles){let result=createVector(0,0);const forward=this.vel.magSq()>1?this.vel.copy().normalize():createVector(1,0);const ahead=p5.Vector.add(this.pos,p5.Vector.mult(forward,Math.max(35,this.vel.mag()*14)));for(const o of obstacles){const dx=ahead.x-o.pos.x,dy=ahead.y-o.pos.y;const rr=this.r+o.r+16;if(dx*dx+dy*dy<rr*rr){result.add(p5.Vector.sub(ahead,o.pos).setMag(this.maxForce*2))}}return result.limit(this.maxForce)}
  separate(items,range=44){const f=createVector(0,0);let n=0;for(const o of items){if(o===this)continue;const dx=this.pos.x-o.pos.x,dy=this.pos.y-o.pos.y,d2=dx*dx+dy*dy;if(d2>0&&d2<range*range){f.add(createVector(dx,dy).div(d2));n++}}if(n){f.div(n);f.setMag(this.maxSpeed);return this.steer(f)}return f}
  update(){this.vel.add(this.acc);this.vel.limit(this.maxSpeed);this.pos.add(this.vel);this.acc.mult(0)}
  edges(){this.pos.x=constrain(this.pos.x,this.r,width-this.r);this.pos.y=constrain(this.pos.y,this.r,height-this.r)}
  debugDraw(){if(!Vehicle.debug)return;push();stroke(80,240,255,150);line(this.pos.x,this.pos.y,this.pos.x+this.vel.x*12,this.pos.y+this.vel.y*12);stroke(255,155,80,170);line(this.pos.x,this.pos.y,this.pos.x+this.lastForce.x*80,this.pos.y+this.lastForce.y*80);noFill();stroke(120,180,255,80);circle(this.pos.x,this.pos.y,100);pop()}
}
