
import React, { useState, useEffect } from "react";
import { Stack, Box, Grid, Typography, IconButton, useTheme, Button } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { Container } from "components";
import { DataList } from '../childs';
import * as Api from "shared/services";
import { SearchInput, ToggleButtons } from "components";
import { Add as AddBoxIcon } from '@mui/icons-material';
import Helper from "shared/helper";


const getGenderStyle = (gender) => {
    const colorMap = {
      Male: "#4CAF50",
      Female: "#2196F3",
      Others: "#FF9800",
    };
    return {

        backgroundColor: "#FBE7E8",
        color: colorMap[gender?.toUpperCase()] || "#4CAF50", 
        borderRadius: "22px",
        fontSize:"12px",
        fontWeight:500,
        padding:"0px"
    };
}

const Component = (props) => {
    const { title } = props;
    const theme = useTheme();
    const [initialize, setInitialize] = useState(false);
    const [pageInfo, setPageInfo] = useState({ page: 0, pageSize: 5 });
    const [rowsCount, setRowsCount] = useState(0);
    const [rows, setRows] = useState([]);
    const [searchStr, setSearchStr] = useState("");

    const NavigateTo = useNavigate();

    const OnSearchChanged = (e) => { setSearchStr(e); }

    const OnPageClicked = (e) => { setPageInfo({ page: 0, pageSize: 5 }); if (e) setPageInfo(e); }


    const FetchResults = async () => {
        let query = null, filters = [];
        setRows([]);
        setRowsCount(0);

        await Api.GetDoctorsCount(query)
            .then(async (res) => {
                if (res.status) {
                    setRowsCount(parseInt(res.values));
                    console.log(res.values);
                } else {
                    console.log(res.statusText);
                }
            });
        
        if (!Helper.IsNullValue(searchStr)) {
            filters.push(`$filter=contains(FullName, '${searchStr}')`);
        }

        const _top = pageInfo.pageSize;
        const _skip = pageInfo.page * pageInfo.pageSize;
        filters.push(`$skip=${_skip}`);
        filters.push(`$top=${_top}`);

        if (!Helper.IsJSONEmpty(filters)) {
            query = filters.join("&");
        }

        let _rows = [];


        global.Busy(true);
        
        await Api.GetDoctorsMulti(query, "DoctorImage").then(async (resP) => {
            if (resP.status) {
                for (let i = 0; i < resP.values.length; i++) {
                    let _Doctor = resP.values[i];
                    let _row = {
                        id: _Doctor.DoctorId,
                        prop1: _Doctor.FullName,
                        prop2: _Doctor.Gender,
                        prop3: _Doctor.Email,
                        prop4: _Doctor.Title,
                        prop5: _Doctor.ConsultationFee,
                    };

                    _Doctor.DoctorImage &&
                        await Api.GetDocumentSingleMedia(_Doctor.DoctorImage.DocId, true, null).then((resI) => {
                            _row = { ..._row, logo: resI.values };
                        })

                    _rows.push(_row);
                }
            }
        });

        setRows(_rows);
        global.Busy(false);
    }


    if (initialize) { setInitialize(false); FetchResults(); }

    useEffect(() => { setInitialize(true); }, [pageInfo, searchStr]);

    useEffect(() => { setInitialize(true); }, []);

    const OnActionClicked = (id, type) => {
        let _route;
        if (type === 'edit') _route = `/Doctors/edit/${id}`;
        if (type === 'view') _route = `/Doctors/view/${id}`;
        if (_route) NavigateTo(_route);
    }

    return (

        <>
            <Container {...props}>
                <Box style={{ width: '100%' }}>
                    <Box sx={{ width: '100%', borderBottom: "1px solid #E4E4E4"  }}>
                        <Typography noWrap variant="subheader" component="div" sx={{ fontWeight: "bold", fontSize: "24px", mb: 2.5 }}>
                            {title}
                        </Typography>
                    </Box>
                    <Stack direction="row" sx={{ width: "100%", justifyContent: 'space-between', alignItems: "center", my: '16px' }}>
                        <SearchInput searchStr={searchStr} onSearchChanged={OnSearchChanged} />
    
                        <Button variant="contained" startIcon={<AddBoxIcon sx={{ width : 16 }}/>}
                            sx={{ borderRadius : 2, fontSize: 12, fontWeight: 700, height: 32, textTransform: "unset", bgcolor: "primary.main" }}
                            onClick={() => NavigateTo("/Doctors/create")}
                        >
                            Add Doctor
                        </Button>
                    </Stack>
                </Box>
                <Box style={{ width: '100%' }}>
                    <DataList rowsCount={rowsCount} rows={rows} pageInfo={pageInfo} onPageClicked={OnPageClicked} getChipStyle={""} onActionClicked={OnActionClicked} />
                </Box>
            </Container>
        </>
    );
};

export default Component;
