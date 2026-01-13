import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  CardActions,
  Box,
} from "@mui/material";

function GovCard({ item, onView, onEdit }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        fontFamily:"Cairo",
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": { boxShadow: 6 },
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight={600} fontFamily={"Cairo"}>
          {item.name}
        </Typography>

        {item.subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }} fontFamily={"Cairo"}>
            {item.subtitle}
          </Typography>
        )}

        {item.governorate && (
          <Typography
            variant="body2"
            sx={{ mt: 2, color: "text.primary" }}
            noWrap={false}
            fontFamily={"Cairo"}
            fontSize={"12px"}
          >
            {item.governorate}
          </Typography>
        )}

        {/* meta tags */}
        {item.meta && (
          <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mt: 2 }}>
            {item.meta.map((m, i) => (
              <Box
                key={i}
                sx={{
                  px: 1.2,
                  py: 0.4,
                  fontSize: "0.75rem",
                  borderRadius: 2,
                  border: "1px solid #ddd",
                  bgcolor: "#fafafa",
                }}
              >
                {m}
              </Box>
            ))}
          </Stack>
        )}
      </CardContent>

      <CardActions sx={{ justifyContent: "flex-end", px: 2, pb: 2 ,gap:1.5 }}>
        <Button  size="small" variant="outlined" onClick={() => onView(item)}>
          عرض
        </Button>
        <Button size="small" variant="contained" onClick={() => onEdit(item)}>
          تعديل
        </Button>
        {/* <Button
          size="small"
          color="error"
          variant="outlined"
          onClick={() => onDelete(item)}
        >
          حذف
        </Button> */}
      </CardActions>
    </Card>
  );
}

// Memoization: لا يُعاد render إلا إذا تغير item أو الدوال
export default React.memo(GovCard);
