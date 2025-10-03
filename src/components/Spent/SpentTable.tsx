import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"
import { SpentInterface } from "../../models/spents/spents.model"

export const SpentTable = ({ data }: { data: SpentInterface[] }) => {
  if (!data) {
    console.log(data)
    data = []
  }

  return (
    <TableContainer
      component={Paper}
      sx={{ width: 9 / 10, maxWidth: 600, maxHeight: 400 }}
    >
      <Table stickyHeader sx={{ minWidth: 100 }}>
        <TableHead>
          <TableRow>
            <TableCell>Nombre</TableCell>
            <TableCell align="right">Precio</TableCell>
            <TableCell align="right">Tipo</TableCell>
            <TableCell align="right">Fecha</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((spent: SpentInterface, i: number) => (
            <TableRow key={i}>
              <TableCell component="th" scope="row">
                {spent.name}
              </TableCell>
              <TableCell align="right">${spent.price}</TableCell>
              <TableCell align="right">{spent.type}</TableCell>
              <TableCell align="right">{spent.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
