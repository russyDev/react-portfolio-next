import React, { FC } from "react";
import { ServiceSection } from "../servicesData";
import { RichText } from "./RichText";

export const DetailSections: FC<{ sections: ServiceSection[] }> = ({ sections }) => (
  <section className="band-paper">
    <div className="w pad split">
      <h2 className="d2 reveal">In detail.</h2>
      <div className="prose">
        {sections.map((section) => (
          <React.Fragment key={section.heading}>
            <h3>{section.heading}</h3>
            <p>
              <RichText text={section.body} />
            </p>
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);
