import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import React from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

export default function AccordionCard({ faq }) {
  return (
    <Accordion
      sx={{
        backgroundColor: "transparent",
        boxShadow: "none",
        borderTop: "1px solid #E0E0E0",
        "&:before": {
          display: "none",
        },
        ":nth-child(5)": {
          borderBottom: "1px solid #E0E0E0",
        },
      }}
    >
      <AccordionSummary
        expandIcon={
          <MdOutlineKeyboardArrowDown className="text-blue-900 text-3xl" />
        }
      >
        <Typography
          sx={{
            fontSize: "18px",
          }}
          className="text-blue-950 hover:text-Red-400"
        >
          {faq.question}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography
          sx={{
            fontSize: "16px",
          }}
          className="text-gray-500"
        >
          {faq.answer}
        </Typography>
      </AccordionDetails>
    </Accordion>
  );
}
