import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="top">
          <img src={props.brandlogo} alt="" />
          <button>Save <Bookmark size={20}/></button>
        </div>
        <div className="content">
          <h4>{props.name} <span>{props.datePosted}</span></h4>
          <h3>{props.post}</h3>
          <div className='level'>
            <div className='l1'>
              <h4>{props.tag1}</h4>
            </div>
            <div className="l2">
              <h4>{props.tag2}</h4>
            </div>
          </div>
        </div>
        <div className="footer">
          <div>
            <h3>{props.pay}</h3>
            <span>{props.loc}</span>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default card